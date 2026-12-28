import { unstable_cache } from 'next/cache';
import { NotionToMarkdown } from 'notion-to-md';
import { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints';
import {
  BLOG_PUBLISHED_FILTER,
  getBlogDbId,
  getDataSourceId,
  getNotionClient,
  isFullPage,
  isNotionNotFoundError,
  isPublishedBlogPost,
  parseBlogPost,
} from '@/utils/notion';
import { BlogPost, BlogPostDetail } from '@/types/blog';
import { REVALIDATE_DETAIL, REVALIDATE_LIST } from '@/constants/cache';
import { registerImageTransformer } from '@/utils/notion-transformers';

function createMarkdownClient() {
  const n2m = new NotionToMarkdown({ notionClient: getNotionClient() });
  registerImageTransformer(n2m);
  return n2m;
}

const fetchBlogPosts = unstable_cache(
  async (): Promise<BlogPost[]> => {
    const notion = getNotionClient();
    const blogDbId = getBlogDbId();
    const dbResponse = await notion.databases.retrieve({
      database_id: blogDbId,
    });

    const dataSourceId = getDataSourceId(dbResponse);

    if (!dataSourceId) {
      throw new Error('Notion data source ID not found');
    }

    const results: PageObjectResponse[] = [];
    let cursor: string | undefined;

    do {
      const response = await notion.dataSources.query({
        data_source_id: dataSourceId,
        filter: BLOG_PUBLISHED_FILTER,
        sorts: [{ property: 'date', direction: 'descending' }],
        ...(cursor ? { start_cursor: cursor } : {}),
      });

      results.push(...response.results.filter(isFullPage));
      cursor = response.has_more && response.next_cursor ? response.next_cursor : undefined;
    } while (cursor);

    return results.map((post) => parseBlogPost(post));
  },
  // 반환하는 필드가 바뀌면 키도 바꾼다. 배포 후에도 이전 형태의 캐시가 남아 있을 수 있다.
  ['blog-list-v2'],
  { revalidate: REVALIDATE_LIST },
);

/**
 * 실패 시 예외를 그대로 던진다. 빈 배열로 삼키면 장애가 "글 없음"으로 보이고 그 결과가 ISR 캐시에 남는다.
 * 예외가 나면 error.tsx가 렌더링되고, ISR 재검증 중이라면 이전 정적 페이지가 계속 제공된다.
 */
export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    return await fetchBlogPosts();
  } catch (error) {
    console.error('[BlogService] Failed to fetch posts:', error);
    throw error;
  }
}

const fetchBlogPost = unstable_cache(
  async (id: string): Promise<BlogPostDetail | null> => {
    if (!id) throw new Error('Post ID is required');
    const notion = getNotionClient();
    const n2m = createMarkdownClient();

    // 두 요청은 병렬로 시작하되, not-found 판단은 페이지 조회 결과로만 한다.
    // 본문 하위 블록(예: 공유되지 않은 synced block 원본)이 404여도 글 전체를 404로 캐시하면 안 된다.
    const pagePromise = notion.pages.retrieve({ page_id: id });
    const mdPromise = n2m.pageToMarkdown(id);
    // 페이지가 없어 일찍 반환할 때 본문 요청의 rejection이 unhandled로 남지 않게 한다.
    mdPromise.catch(() => undefined);

    let pageResponse: Awaited<typeof pagePromise>;
    try {
      pageResponse = await pagePromise;
    } catch (error) {
      // 확정적인 not-found만 null로 캐시하고, 일시 장애는 throw해서 캐시되지 않게 한다.
      if (isNotionNotFoundError(error)) return null;
      throw error;
    }

    // 작성 중인 글은 주소를 직접 입력해도 볼 수 없게 한다.
    if (!isFullPage(pageResponse) || !isPublishedBlogPost(pageResponse)) {
      return null;
    }

    const mdBlocks = await mdPromise;

    const metaData = parseBlogPost(pageResponse);
    const mdString = n2m.toMarkdownString(mdBlocks);

    return {
      ...metaData,
      content: mdString.parent,
    };
  },
  ['blog-detail-v2'],
  { revalidate: REVALIDATE_DETAIL },
);

/**
 * 글이 없으면 null, Notion 일시 장애 등은 예외를 던진다.
 * 호출부는 null일 때만 notFound()를 호출해야 404가 잘못 캐시되지 않는다.
 */
export async function getBlogPost(id: string): Promise<BlogPostDetail | null> {
  try {
    return await fetchBlogPost(id);
  } catch (error) {
    console.error(`[BlogService] Failed to fetch post ${id}:`, error);
    throw error;
  }
}

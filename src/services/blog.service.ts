import { unstable_cache } from 'next/cache';
import { NotionToMarkdown } from 'notion-to-md';
import { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints';
import { getBlogDbId, getDataSourceId, getNotionClient, isFullPage, isNotionNotFoundError, parseBlogPost } from '@/utils/notion';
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
        sorts: [{ property: 'date', direction: 'descending' }],
        ...(cursor ? { start_cursor: cursor } : {}),
      });

      results.push(...response.results.filter(isFullPage));
      cursor = response.has_more && response.next_cursor ? response.next_cursor : undefined;
    } while (cursor);

    return results.map((post) => parseBlogPost(post));
  },
  ['blog-list'],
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

    let pageResponse: Awaited<ReturnType<typeof notion.pages.retrieve>>;
    let mdBlocks: Awaited<ReturnType<typeof n2m.pageToMarkdown>>;

    try {
      [pageResponse, mdBlocks] = await Promise.all([notion.pages.retrieve({ page_id: id }), n2m.pageToMarkdown(id)]);
    } catch (error) {
      // 확정적인 not-found만 null로 캐시하고, 일시 장애는 throw해서 캐시되지 않게 한다.
      if (isNotionNotFoundError(error)) return null;
      throw error;
    }

    if (!isFullPage(pageResponse)) {
      return null;
    }

    const metaData = parseBlogPost(pageResponse);
    const mdString = n2m.toMarkdownString(mdBlocks);

    return {
      ...metaData,
      content: mdString.parent,
    };
  },
  ['blog-detail'],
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

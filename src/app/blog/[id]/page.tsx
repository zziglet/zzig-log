import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import BlogArticle from '@/components/blog/BlogArticle';
import BlogDetailContent from '@/components/blog/BlogDetailContent';
import { renderBlogMarkdown } from '@/components/blog/renderBlogMarkdown';
import LivelyCharacters from '@/components/illustration/LivelyCharacters';
import { getNextItem } from '@/utils/list';
import { createPageMetadata } from '@/utils/metadata';
import { getBlogPost, getBlogPosts } from '@/services/blog.service';

export const revalidate = 600;

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await getBlogPost(id);

  if (!post) {
    return { title: 'Post Not Found' };
  }

  return createPageMetadata({
    title: post.title,
    description: post.subtitle || '개발 블로그 포스트',
    path: `/blog/${post.id}`,
    image: post.thumbnail,
    article: { publishedAt: post.publishedAt, updatedAt: post.updatedAt, tags: post.tags },
  });
}

async function getNextPost(id: string) {
  try {
    const next = getNextItem(await getBlogPosts(), id);
    return next && { id: next.id, title: next.title };
  } catch {
    // 목록을 못 불러와도 글은 보여 준다. 오류는 서비스에서 기록한다.
    return null;
  }
}

export default async function BlogDetailPage({ params }: Props) {
  const { id } = await params;
  const [post, next] = await Promise.all([getBlogPost(id), getNextPost(id)]);

  if (!post) {
    notFound();
  }

  // 본문 원문은 클라이언트로 보내지 않는다. 변환된 결과만 있으면 된다.
  const { content, ...meta } = post;
  const { body, headings } = renderBlogMarkdown(content);

  return (
    <LivelyCharacters>
      <BlogDetailContent post={meta} next={next}>
        <BlogArticle headings={headings}>{body}</BlogArticle>
      </BlogDetailContent>
    </LivelyCharacters>
  );
}

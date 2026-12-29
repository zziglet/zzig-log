import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import BlogArticle from '@/components/blog/BlogArticle';
import BlogDetailContent from '@/components/blog/BlogDetailContent';
import { renderBlogMarkdown } from '@/components/blog/renderBlogMarkdown';
import PageFrame from '@/components/common/layout/PageFrame';
import { PageContainer } from '@/styles/shared.styles';
import { createPageMetadata } from '@/utils/metadata';
import { getBlogPost } from '@/services/blog.service';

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

export default async function BlogDetailPage({ params }: Props) {
  const { id } = await params;
  const post = await getBlogPost(id);

  if (!post) {
    notFound();
  }

  // 본문 원문은 클라이언트로 보내지 않는다. 변환된 결과만 있으면 된다.
  const { content, ...meta } = post;
  const { body, headings } = renderBlogMarkdown(content);

  return (
    <PageFrame>
      <PageContainer>
        <BlogDetailContent post={meta}>
          <BlogArticle headings={headings}>{body}</BlogArticle>
        </BlogDetailContent>
      </PageContainer>
    </PageFrame>
  );
}

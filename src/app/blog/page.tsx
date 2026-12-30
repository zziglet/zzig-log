import { Metadata } from 'next';
import BlogContent from '@/components/blog/BlogContent';
import PageFrame from '@/components/common/layout/PageFrame';
import { SectionTitle } from '@/styles/shared.styles';
import { createPageMetadata } from '@/utils/metadata';
import { getBlogPosts } from '@/services/blog.service';

export const revalidate = 60;

export const metadata: Metadata = createPageMetadata({
  title: 'Blog',
  description: 'zziglet의 개발 블로그 글 목록입니다.',
  path: '/blog',
});

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <PageFrame>
      <SectionTitle>Blog</SectionTitle>
      <BlogContent posts={posts} />
    </PageFrame>
  );
}

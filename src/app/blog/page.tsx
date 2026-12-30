import { Suspense } from 'react';
import { Metadata } from 'next';
import BlogContent, { BlogBrowser } from '@/components/blog/BlogContent';
import BlogHero from '@/components/blog/BlogHero';
import PageFrame from '@/components/common/layout/PageFrame';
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
    <>
      <BlogHero />
      <PageFrame style={{ paddingTop: 34, paddingBottom: 110, minHeight: '46vh' }}>
        {/* 정적 HTML에도 목록이 들어가도록 전체 목록을 fallback으로 둔다. */}
        <Suspense fallback={<BlogBrowser posts={posts} />}>
          <BlogContent posts={posts} />
        </Suspense>
      </PageFrame>
    </>
  );
}

import { getBlogPosts } from '@/services/blog.service';
import { createRssFeed } from '@/utils/rss';

export const dynamic = 'force-static';
export const revalidate = 3600;

export async function GET() {
  return new Response(createRssFeed(await getBlogPosts()), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}

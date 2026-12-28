import type { MetadataRoute } from 'next';
import { BASE_URL } from '@/constants';
import { getBlogPosts } from '@/services/blog.service';
import { getPortfolioPosts } from '@/services/portfolio.service';

export const revalidate = 3600;

function createSection(path: string, posts: { id: string; updatedAt: string }[]): MetadataRoute.Sitemap {
  const latest = posts
    .map((post) => post.updatedAt)
    .sort()
    .at(-1);

  return [
    { url: `${BASE_URL}${path}`, ...(latest ? { lastModified: latest } : {}) },
    ...posts.map((post) => ({ url: `${BASE_URL}${path}/${post.id}`, lastModified: post.updatedAt })),
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [blogPosts, portfolioPosts] = await Promise.all([getBlogPosts(), getPortfolioPosts()]);

  return [{ url: BASE_URL }, ...createSection('/blog', blogPosts), ...createSection('/portfolio', portfolioPosts)];
}

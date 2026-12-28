import { afterEach, describe, expect, it, vi } from 'vitest';
import sitemap from '@/app/sitemap';
import { BASE_URL, resolveBaseUrl } from '@/constants';
import { getBlogPosts } from '@/services/blog.service';
import { getPortfolioPosts } from '@/services/portfolio.service';
import { BlogPost } from '@/types/blog';
import { PortfolioPost } from '@/types/portfolio';
import { createPageMetadata } from '../metadata';
import { createRssFeed } from '../rss';

vi.mock('@/services/blog.service', () => ({ getBlogPosts: vi.fn() }));
vi.mock('@/services/portfolio.service', () => ({ getPortfolioPosts: vi.fn() }));

const post: BlogPost = {
  id: 'post-id',
  title: 'React & <Suspense>',
  subtitle: '제어 문자\u0008 제거',
  category: '개발',
  tags: ['React'],
  thumbnail: null,
  date: '2026.01.02',
  publishedAt: '2026-01-02T00:00:00.000Z',
  updatedAt: '2026-02-01T00:00:00.000Z',
};

afterEach(() => {
  vi.clearAllMocks();
});

describe('resolveBaseUrl', () => {
  it.each([undefined, '', 'http://localhost:3000'])('uses the real domain in production when the env is %s', (configured) => {
    expect(resolveBaseUrl(configured, true)).toBe('https://zziglet.com');
  });

  it('uses the configured URL without a trailing slash', () => {
    expect(resolveBaseUrl('https://example.com/', true)).toBe('https://example.com');
  });

  it('uses localhost in development', () => {
    expect(resolveBaseUrl(undefined, false)).toBe('http://localhost:3000');
  });
});

describe('sitemap', () => {
  it('lists every detail page with its last edit time', async () => {
    vi.mocked(getBlogPosts).mockResolvedValue([post, { ...post, id: 'older', updatedAt: '2026-01-15T00:00:00.000Z' }]);
    vi.mocked(getPortfolioPosts).mockResolvedValue([{ id: 'project-id', updatedAt: '2026-03-01T00:00:00.000Z' } as PortfolioPost]);

    await expect(sitemap()).resolves.toEqual([
      { url: BASE_URL },
      { url: `${BASE_URL}/blog`, lastModified: '2026-02-01T00:00:00.000Z' },
      { url: `${BASE_URL}/blog/post-id`, lastModified: '2026-02-01T00:00:00.000Z' },
      { url: `${BASE_URL}/blog/older`, lastModified: '2026-01-15T00:00:00.000Z' },
      { url: `${BASE_URL}/portfolio`, lastModified: '2026-03-01T00:00:00.000Z' },
      { url: `${BASE_URL}/portfolio/project-id`, lastModified: '2026-03-01T00:00:00.000Z' },
    ]);
  });
});

describe('createRssFeed', () => {
  it('produces well-formed XML from titles with special characters', () => {
    const xml = new DOMParser().parseFromString(createRssFeed([post]), 'application/xml');

    expect(xml.querySelector('parsererror')).toBeNull();
    expect(xml.querySelector('item > title')?.textContent).toBe('React & <Suspense>');
    expect(xml.querySelector('item > description')?.textContent).toBe('제어 문자 제거');
    expect(xml.querySelector('item > link')?.textContent).toBe(`${BASE_URL}/blog/post-id`);
    expect(xml.querySelector('item > pubDate')?.textContent).toBe('Fri, 02 Jan 2026 00:00:00 GMT');
  });
});

describe('createPageMetadata', () => {
  it('falls back to the default OG image when there is no thumbnail', () => {
    const metadata = createPageMetadata({ title: '제목', description: '설명', path: '/blog/post-id', image: null });

    expect(metadata.alternates?.canonical).toBe('/blog/post-id');
    expect(metadata.openGraph?.images).toEqual([expect.objectContaining({ url: '/images/og_default.png' })]);
  });

  it('uses the post thumbnail when there is one', () => {
    const metadata = createPageMetadata({ title: '제목', description: '설명', path: '/blog/post-id', image: '/thumbnail' });

    expect(metadata.openGraph?.images).toEqual([{ url: '/thumbnail' }]);
  });
});

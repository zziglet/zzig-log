import type { Metadata } from 'next';
import { RSS_PATH, SITE_NAME } from '@/constants';

const DEFAULT_OG_IMAGE = { url: '/images/og_default.png', width: 1200, height: 630, alt: SITE_NAME };

interface PageMetadataOptions {
  title: string;
  description: string;
  /** canonical로 쓸 경로. 같은 글이 여러 주소로 색인되지 않게 한다. */
  path: string;
  image?: string | null;
  article?: { publishedAt: string; updatedAt: string; tags: string[] };
}

/**
 * Next.js는 openGraph와 alternates를 상위 레이아웃과 병합하지 않고 통째로 교체한다.
 * 페이지마다 빠지는 값이 없도록 여기서 한 번에 만든다.
 */
export function createPageMetadata({ title, description, path, image, article }: PageMetadataOptions): Metadata {
  const common = {
    title,
    description,
    url: path,
    siteName: SITE_NAME,
    locale: 'ko_KR',
    images: [image ? { url: image } : DEFAULT_OG_IMAGE],
  };

  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: { 'application/rss+xml': [{ url: RSS_PATH, title: SITE_NAME }] },
    },
    openGraph: article
      ? { ...common, type: 'article', publishedTime: article.publishedAt, modifiedTime: article.updatedAt, tags: article.tags }
      : { ...common, type: 'website' },
  };
}

import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import LivelyCharacters from '@/components/illustration/LivelyCharacters';
import PortfolioDetailContent from '@/components/portfolio/PortfolioDetailContent';
import { getNextItem } from '@/utils/list';
import { createPageMetadata } from '@/utils/metadata';
import { sortPortfolioPosts } from '@/utils/portfolio';
import { getPortfolioPost, getPortfolioPosts } from '@/services/portfolio.service';

export const revalidate = 600;

interface PortfolioDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PortfolioDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const post = await getPortfolioPost(id);

  if (!post) {
    return { title: 'Portfolio Not Found' };
  }

  return createPageMetadata({
    title: post.title,
    description: post.description || '포트폴리오 프로젝트',
    path: `/portfolio/${post.id}`,
    image: post.thumbnail,
    article: { publishedAt: post.publishedAt, updatedAt: post.updatedAt, tags: post.tags },
  });
}

async function getNextPost(id: string) {
  try {
    const next = getNextItem(sortPortfolioPosts(await getPortfolioPosts()), id);
    return next && { id: next.id, title: next.title };
  } catch {
    // 목록을 못 불러와도 글은 보여 준다. 오류는 서비스에서 기록한다.
    return null;
  }
}

export default async function PortfolioDetailPage({ params }: PortfolioDetailPageProps) {
  const { id } = await params;
  const [post, next] = await Promise.all([getPortfolioPost(id), getNextPost(id)]);

  if (!post) {
    notFound();
  }

  return (
    <LivelyCharacters>
      <PortfolioDetailContent post={post} next={next} />
    </LivelyCharacters>
  );
}

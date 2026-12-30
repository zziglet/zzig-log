import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import LivelyCharacters from '@/components/illustration/LivelyCharacters';
import PortfolioDetailContent from '@/components/portfolio/PortfolioDetailContent';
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

/** 목록 순서에서 다음 프로젝트. 마지막 다음은 처음으로 돌아간다. */
async function getNextPost(id: string) {
  try {
    const posts = sortPortfolioPosts(await getPortfolioPosts());
    const index = posts.findIndex((post) => post.id === id);
    const next = posts[(index + 1) % posts.length];
    return index === -1 || next.id === id ? null : { id: next.id, title: next.title };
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

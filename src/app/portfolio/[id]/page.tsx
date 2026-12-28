import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import PortfolioDetailContent from '@/components/portfolio/PortfolioDetailContent';
import { PageContainer } from '@/styles/shared.styles';
import { createPageMetadata } from '@/utils/metadata';
import { getPortfolioPost } from '@/services/portfolio.service';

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

export default async function PortfolioDetailPage({ params }: PortfolioDetailPageProps) {
  const { id } = await params;
  const post = await getPortfolioPost(id);

  if (!post) {
    notFound();
  }

  return (
    <PageContainer>
      <PortfolioDetailContent post={post} />
    </PageContainer>
  );
}

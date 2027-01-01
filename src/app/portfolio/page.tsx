import { Suspense } from 'react';
import { Metadata } from 'next';
import PageFrame from '@/components/common/layout/PageFrame';
import LivelyCharacters from '@/components/illustration/LivelyCharacters';
import PortfolioContent, { PortfolioBrowser } from '@/components/portfolio/PortfolioContent';
import PortfolioHero from '@/components/portfolio/PortfolioHero';
import { createPageMetadata } from '@/utils/metadata';
import { sortPortfolioPosts } from '@/utils/portfolio';
import { getPortfolioPosts } from '@/services/portfolio.service';

export const revalidate = 60;

export const metadata: Metadata = createPageMetadata({
  title: 'Portfolio',
  description: 'zziglet이 작업한 프로젝트를 모아둔 포트폴리오 페이지입니다.',
  path: '/portfolio',
});

export default async function PortfolioPage() {
  const posts = sortPortfolioPosts(await getPortfolioPosts());

  return (
    <LivelyCharacters>
      <PortfolioHero />
      <PageFrame style={{ paddingTop: 34, paddingBottom: 80 }}>
        {/* 정적 HTML에도 목록이 들어가도록 기본 보기를 fallback으로 둔다. */}
        <Suspense fallback={<PortfolioBrowser posts={posts} />}>
          <PortfolioContent posts={posts} />
        </Suspense>
      </PageFrame>
    </LivelyCharacters>
  );
}

'use client';

import { useSearchParams } from 'next/navigation';
import styled from '@emotion/styled';
import { RiGalleryView2, RiListCheck2 } from '@remixicon/react';
import FilterButton, { FilterGroup } from '@/components/common/FilterButton';
import PortfolioItem from '@/components/portfolio/PortfolioItem';
import { PortfolioPost } from '@/types/portfolio';
import { getPlatform } from '@/utils/portfolio';
import { replaceQuery } from '@/utils/query';

const FILTERS = [
  { value: 'all', label: '전체' },
  { value: 'web', label: '웹' },
  { value: 'app', label: '앱' },
] as const;

const VIEWS = [
  { value: 'list', label: '리스트', Icon: RiListCheck2 },
  { value: 'gallery', label: '갤러리', Icon: RiGalleryView2 },
] as const;

export type PortfolioView = (typeof VIEWS)[number]['value'];
type PortfolioFilter = (typeof FILTERS)[number]['value'];

const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 32px;
`;

const Works = styled.div`
  &[data-view='gallery'] {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
    gap: 0 36px;
  }
`;

const EmptyState = styled.p`
  padding: 56px 0;
  font-size: 16px;
  line-height: 1.8;
`;

interface PortfolioBrowserProps {
  posts: PortfolioPost[];
  view: PortfolioView;
  filter: PortfolioFilter;
}

/** 주소를 읽기 전에 보여 줄 때는 view와 filter의 기본값으로 바로 렌더링한다. */
export function PortfolioBrowser({ posts, view = 'list', filter = 'all' }: Partial<PortfolioBrowserProps> & Pick<PortfolioBrowserProps, 'posts'>) {
  const visiblePosts = filter === 'all' ? posts : posts.filter((post) => getPlatform(post.category) === filter);

  return (
    <>
      <Toolbar>
        <FilterGroup role="group" aria-label="분류">
          {FILTERS.map(({ value, label }) => (
            <FilterButton key={value} type="button" aria-pressed={filter === value} onClick={() => replaceQuery('type', value, 'all')}>
              {label}
            </FilterButton>
          ))}
        </FilterGroup>
        <FilterGroup role="group" aria-label="보기 방식">
          {VIEWS.map(({ value, label, Icon }) => (
            <FilterButton key={value} type="button" aria-pressed={view === value} onClick={() => replaceQuery('view', value, 'list')}>
              <Icon size={20} aria-hidden="true" />
              {label}
            </FilterButton>
          ))}
        </FilterGroup>
      </Toolbar>

      {visiblePosts.length > 0 ? (
        <Works data-view={view}>
          {visiblePosts.map((post, index) => (
            <PortfolioItem key={post.id} post={post} view={view} priority={index === 0} />
          ))}
        </Works>
      ) : (
        <EmptyState>아직 올린 프로젝트가 없습니다.</EmptyState>
      )}
    </>
  );
}

function PortfolioContent({ posts }: { posts: PortfolioPost[] }) {
  const params = useSearchParams();
  const view = VIEWS.find(({ value }) => value === params.get('view'))?.value;
  const filter = FILTERS.find(({ value }) => value === params.get('type'))?.value;

  return <PortfolioBrowser posts={posts} view={view} filter={filter} />;
}

export default PortfolioContent;

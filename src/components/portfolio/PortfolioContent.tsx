'use client';

import { useSearchParams } from 'next/navigation';
import styled from '@emotion/styled';
import { RiGalleryView2, RiListCheck2 } from '@remixicon/react';
import PortfolioItem from '@/components/portfolio/PortfolioItem';
import { PortfolioPost } from '@/types/portfolio';
import { getPlatform } from '@/utils/portfolio';
import { theme } from '@/styles/theme';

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

const Group = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 26px;
`;

const Option = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 44px;
  min-height: 44px;
  justify-content: center;
  color: ${theme.colors.moss};
  ${theme.handwriting}
  font-size: 24px;

  &[aria-pressed='true'] {
    color: ${theme.colors.ink};
    background: linear-gradient(${theme.colors.butter}, ${theme.colors.butter}) 0 72% / 100% 34% no-repeat;
  }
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

  // 상세 페이지에서 뒤로 왔을 때 고른 보기와 분류가 남도록 주소에 적어 둔다.
  const select = (key: 'view' | 'type', value: string, defaultValue: string) => {
    const params = new URLSearchParams(window.location.search);
    if (value === defaultValue) params.delete(key);
    else params.set(key, value);
    const query = params.toString();
    window.history.replaceState(null, '', query ? `?${query}` : window.location.pathname);
  };

  return (
    <>
      <Toolbar>
        <Group role="group" aria-label="분류">
          {FILTERS.map(({ value, label }) => (
            <Option key={value} type="button" aria-pressed={filter === value} onClick={() => select('type', value, 'all')}>
              {label}
            </Option>
          ))}
        </Group>
        <Group role="group" aria-label="보기 방식">
          {VIEWS.map(({ value, label, Icon }) => (
            <Option key={value} type="button" aria-pressed={view === value} onClick={() => select('view', value, 'list')}>
              <Icon size={20} aria-hidden="true" />
              {label}
            </Option>
          ))}
        </Group>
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

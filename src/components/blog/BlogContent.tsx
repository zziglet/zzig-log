'use client';

import { useSearchParams } from 'next/navigation';
import styled from '@emotion/styled';
import BlogItem from '@/components/blog/BlogItem';
import FilterButton, { FilterGroup } from '@/components/common/FilterButton';
import { BlogPost, CATEGORIES, CategoryType } from '@/types/blog';
import { replaceQuery } from '@/utils/query';

const EmptyState = styled.p`
  padding: 56px 0;
  font-size: 16px;
  line-height: 1.8;
`;

interface BlogBrowserProps {
  posts: BlogPost[];
  category?: CategoryType;
}

/** 주소를 읽기 전에 보여 줄 때는 category의 기본값으로 바로 렌더링한다. */
export function BlogBrowser({ posts, category = '전체' }: BlogBrowserProps) {
  const visiblePosts = category === '전체' ? posts : posts.filter((post) => post.category === category);

  return (
    <>
      <FilterGroup role="group" aria-label="분류">
        {CATEGORIES.map((value) => (
          <FilterButton key={value} type="button" aria-pressed={category === value} onClick={() => replaceQuery('category', value, '전체')}>
            {value}
          </FilterButton>
        ))}
      </FilterGroup>

      {visiblePosts.length > 0 ? (
        visiblePosts.map((post, index) => <BlogItem key={post.id} post={post} priority={index === 0} />)
      ) : (
        <EmptyState>아직 올린 글이 없습니다.</EmptyState>
      )}
    </>
  );
}

function BlogContent({ posts }: { posts: BlogPost[] }) {
  const params = useSearchParams();
  const category = CATEGORIES.find((value) => value === params.get('category'));

  return <BlogBrowser posts={posts} category={category} />;
}

export default BlogContent;

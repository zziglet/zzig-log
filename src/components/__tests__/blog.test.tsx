import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import BlogContent from '@/components/blog/BlogContent';
import BlogDetailContent from '@/components/blog/BlogDetailContent';
import { BlogPost } from '@/types/blog';

const search = vi.hoisted(() => ({ current: '' }));
vi.mock('next/navigation', () => ({ useSearchParams: () => new URLSearchParams(search.current) }));
vi.mock('@/components/comments/GiscusComments', () => ({ default: () => null }));

const createPost = (override: Partial<BlogPost>): BlogPost => ({
  id: 'id',
  title: '글',
  subtitle: '작나블',
  category: '개발',
  tags: [],
  thumbnail: null,
  date: '2026.05.14',
  publishedAt: '2026-05-14T00:00:00.000Z',
  updatedAt: '2026-05-14T00:00:00.000Z',
  ...override,
});

const posts = [createPost({ id: 'review', title: '[회고] 돌아보기', category: '회고', date: '2026.06.05' }), createPost({ id: 'dev', title: '[개발] 만들기' })];

beforeEach(() => {
  search.current = '';
  window.history.replaceState(null, '', '/blog');
});
afterEach(cleanup);

describe('BlogContent', () => {
  it('shows every post without the category prefix', () => {
    render(<BlogContent posts={posts} />);

    expect(screen.getAllByRole('heading', { level: 2 }).map((title) => title.textContent)).toEqual(['돌아보기', '만들기']);
    expect(screen.getByText('6월 5일')).toHaveAttribute('datetime', '2026-06-05');
    expect(screen.getByText('회고, 작나블')).toBeInTheDocument();
  });

  it('offers only the categories in use', () => {
    render(<BlogContent posts={posts} />);

    expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual(['전체', '개발', '회고']);
  });

  it('restores the category from the address and keeps the choice there', () => {
    search.current = 'category=회고';
    render(<BlogContent posts={posts} />);

    expect(screen.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual(['/blog/review']);
    screen.getByRole('button', { name: '개발' }).click();
    expect(new URLSearchParams(window.location.search).get('category')).toBe('개발');
    screen.getByRole('button', { name: '전체' }).click();
    expect(window.location.search).toBe('');
  });

  it('falls back to every post when the address has an unknown category', () => {
    search.current = 'category=알고리즘';
    render(<BlogContent posts={posts} />);

    expect(screen.getAllByRole('link')).toHaveLength(2);
  });
});

describe('BlogDetailContent', () => {
  it('links back to the list and on to the next post', () => {
    render(
      <BlogDetailContent post={posts[0]} next={{ id: 'dev', title: '[개발] 만들기' }}>
        본문
      </BlogDetailContent>,
    );

    expect(screen.getByRole('heading', { level: 1, name: '돌아보기' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Blog 목록' })).toHaveAttribute('href', '/blog');
    expect(screen.getByRole('link', { name: /다음 글/ })).toHaveAttribute('href', '/blog/dev');
    expect(screen.getByRole('button', { name: '링크 복사' })).toBeInTheDocument();
  });
});

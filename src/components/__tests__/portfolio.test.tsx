import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import PortfolioContent from '@/components/portfolio/PortfolioContent';
import PortfolioDetailContent from '@/components/portfolio/PortfolioDetailContent';
import PortfolioMarkdownContent from '@/components/portfolio/PortfolioMarkdownContent';
import { PortfolioPost } from '@/types/portfolio';

const search = vi.hoisted(() => ({ current: '' }));
vi.mock('next/navigation', () => ({ useSearchParams: () => new URLSearchParams(search.current) }));

const createPost = (override: Partial<PortfolioPost>): PortfolioPost => ({
  id: 'id',
  title: '프로젝트',
  description: '설명',
  thumbnail: null,
  category: 'Frontend Engineer',
  tags: ['React'],
  githubUrl: null,
  webUrl: null,
  startDate: '2025-01-01',
  endDate: null,
  publishedAt: '2025-01-01T00:00:00.000Z',
  updatedAt: '2025-01-01T00:00:00.000Z',
  ...override,
});

const posts = [createPost({ id: 'web', title: '웹 프로젝트' }), createPost({ id: 'app', title: '앱 프로젝트 : 우수상', category: 'Android Developer' })];

beforeEach(() => {
  search.current = '';
  window.history.replaceState(null, '', '/portfolio');
});
afterEach(cleanup);

describe('PortfolioContent', () => {
  it('links every project to its page', () => {
    render(<PortfolioContent posts={posts} />);

    expect(screen.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual(['/portfolio/web', '/portfolio/app']);
    expect(screen.getByRole('heading', { name: '앱 프로젝트' })).toBeInTheDocument();
    expect(screen.getByText('우수상')).toBeInTheDocument();
  });

  it('restores the filter and view from the address', () => {
    search.current = 'type=app&view=gallery';
    const { container } = render(<PortfolioContent posts={posts} />);

    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.getByRole('button', { name: '앱' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: '갤러리' })).toHaveAttribute('aria-pressed', 'true');
    expect(container.querySelector('[data-character]')).toBeNull();
  });

  it('keeps the choice in the address without the default values', () => {
    render(<PortfolioContent posts={posts} />);

    screen.getByRole('button', { name: '갤러리' }).click();
    expect(window.location.search).toBe('?view=gallery');
    screen.getByRole('button', { name: '리스트' }).click();
    expect(window.location.search).toBe('');
  });
});

describe('PortfolioDetailContent', () => {
  it('falls back to the category and tags when the content has no overview', () => {
    render(<PortfolioDetailContent post={{ ...posts[1], content: '본문' }} next={{ id: 'web', title: '웹 프로젝트' }} />);

    expect(screen.getByRole('heading', { level: 1, name: '앱 프로젝트' })).toBeInTheDocument();
    expect(screen.getAllByRole('term').map((term) => term.textContent)).toEqual(['역할', '기간', '수상', '기술']);
    expect(screen.getByText('본문')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /다음 이야기/ })).toHaveAttribute('href', '/portfolio/web');
  });
});

describe('project story', () => {
  const problem = (indent: string) => `${indent}- **문제 상황**
${indent}    - 화면이 **흩어져** 있음
${indent}- **결과**
${indent}    - 한 화면으로 모음`;

  it.each([
    ['nested in the numbered item', `1. **대시보드**\n\n    ![image](/a.png)\n\n${problem('    ')}\n1. **통계**\n\n${problem('    ')}`],
    ['separated from the numbered item', `1. **대시보드**\n\n![image](/a.png)\n\n${problem('')}\n1. **통계**\n\n${problem('')}`],
  ])('turns the problem list %s into beats', (_, content) => {
    const { container } = render(<PortfolioMarkdownContent content={content} />);

    expect(screen.getAllByRole('heading', { level: 3 }).map((title) => title.textContent)).toEqual(['대시보드', '통계']);
    expect([...container.querySelectorAll<HTMLElement>('[data-beat]')].map((beat) => beat.dataset.beat)).toEqual(['worry', 'relief', 'worry', 'relief']);
    const [first] = container.querySelectorAll<HTMLElement>('[data-beat]');
    expect(within(first).getByRole('heading', { level: 4, name: '읽은 불편' })).toBeInTheDocument();
    expect(first).toHaveTextContent('화면이 흩어져 있음');
    expect(container.querySelector('ol')).toBeNull();
  });

  it('leaves ordinary lists alone', () => {
    const { container } = render(<PortfolioMarkdownContent content={'1. **굵게** 시작하는 문장\n2. 다음\n\n- **결과**는 문장의 일부'} />);

    expect(container.querySelectorAll('ol > li')).toHaveLength(2);
    expect(container.querySelector('[data-beat]')).toBeNull();
  });
});

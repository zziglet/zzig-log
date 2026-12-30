import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import EndingSection from '@/components/home/EndingSection';
import HomeStage from '@/components/home/HomeStage';
import { HOME_PROJECT_IDS } from '@/constants/portfolio';
import { PortfolioPost } from '@/types/portfolio';
import { getHomePeople } from '@/utils/home';

const createPost = (id: string, override: Partial<PortfolioPost> = {}): PortfolioPost => ({
  id,
  title: 'Kioschool : 수상',
  description: '설명',
  thumbnail: null,
  category: 'Frontend',
  tags: [],
  githubUrl: null,
  webUrl: null,
  startDate: '2025-09-23',
  endDate: null,
  publishedAt: '',
  updatedAt: '',
  ...override,
});

const { people, featuredCount } = getHomePeople(HOME_PROJECT_IDS.map((id) => createPost(id)));

beforeEach(() => {
  // jsdom은 크기를 계산하지 않으므로 화면이 있는 것처럼 꾸민다.
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(1280);
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(800);
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const nextFrames = () => act(() => new Promise((resolve) => setTimeout(resolve, 60)));

describe('HomeStage', () => {
  it('opens a person outside the scroll in place and closes with Escape', async () => {
    render(<HomeStage people={people} featuredCount={featuredCount} />);
    expect(screen.getByRole('link', { name: '다른 이력 보기' })).toHaveAttribute('href', '#info');

    const reader = screen.getByRole('button', { name: /BokBookBok 보기/ });
    fireEvent.click(reader);
    await nextFrames();
    expect(screen.getByRole('button', { name: '처음으로' })).toHaveFocus();
    expect(screen.getByText('같이 읽을 사람').closest('article')).toHaveStyle({ visibility: 'visible' });
    expect(window.scrollTo).not.toHaveBeenCalled();

    fireEvent.keyDown(document, { key: 'Escape' });
    await nextFrames();
    expect(screen.queryByRole('button', { name: '처음으로' })).toBeNull();
    expect(reader).toHaveFocus();
  });

  it('scrolls straight to a featured person', () => {
    render(<HomeStage people={people} featuredCount={featuredCount} />);

    fireEvent.click(screen.getByRole('button', { name: /Kioschool 보기/ }));
    expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'instant' }));
    expect(screen.queryByRole('button', { name: '처음으로' })).toBeNull();
  });
});

describe('EndingSection', () => {
  it('names the project by whether it is still going', () => {
    const { rerender } = render(<EndingSection project={createPost('a')} />);
    expect(screen.getByRole('link', { name: /지금 만드는 것/ })).toHaveTextContent('Kioschool');

    rerender(<EndingSection project={createPost('a', { endDate: '2025-12-01' })} />);
    expect(screen.getByRole('link', { name: /최근에 만든 것/ })).toHaveAttribute('href', '/portfolio/a');
  });
});

import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import EndingSection from '@/components/home/EndingSection';
import HomePhone from '@/components/home/HomePhone';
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

const people = getHomePeople(HOME_PROJECT_IDS.map((id) => createPost(id)));

beforeEach(() => {
  // jsdom은 크기를 계산하지 않으므로 화면이 있는 것처럼 꾸민다.
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(1280);
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(800);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const nextFrames = (time = 60) => act(() => new Promise((resolve) => setTimeout(resolve, time)));

const movePointer = (x: number, y: number) => fireEvent(window, new MouseEvent('pointermove', { clientX: x, clientY: y }));

/** 화면을 옮기지 않고, 누른 링크를 따라가는지만 본다. */
const followsLink = (link: HTMLElement) => {
  let isFollowed = false;
  const check = (event: Event) => {
    isFollowed = !event.defaultPrevented;
    event.preventDefault();
  };
  window.addEventListener('click', check, { once: true });
  // next/link는 보조 키를 누른 클릭을 브라우저에 맡긴다.
  fireEvent.click(link, { metaKey: true });
  return isFollowed;
};

const isOpen = (text: string) => screen.getByText(text).closest('article')!.style.visibility === 'visible';
const getPerson = () => screen.getByRole('link', { name: /BokBookBok 보기/ });

describe('HomeStage', () => {
  it('opens a story under the mouse and keeps it when the mouse leaves', async () => {
    render(<HomeStage people={people} />);
    await nextFrames();
    expect(isOpen('같이 읽을 사람')).toBe(false);

    // 다섯 번째 사람이 서 있는 자리
    movePointer(1280 * (0.4 + (0.53 * 4) / 6), 480);
    await nextFrames();
    expect(isOpen('같이 읽을 사람')).toBe(false);
    await nextFrames(300);
    expect(isOpen('같이 읽을 사람')).toBe(true);

    movePointer(300, 700);
    await nextFrames(300);
    expect(isOpen('같이 읽을 사람')).toBe(true);
  });

  it('opens the story on the first tap and follows the link on the second', async () => {
    render(<HomeStage people={people} />);

    fireEvent.pointerDown(getPerson(), { pointerType: 'touch' });
    expect(fireEvent.click(getPerson())).toBe(false);
    await nextFrames();
    expect(isOpen('같이 읽을 사람')).toBe(true);

    expect(followsLink(getPerson())).toBe(true);
  });

  it('follows the link right away with a mouse', () => {
    render(<HomeStage people={people} />);
    expect(getPerson()).toHaveAttribute('href', `/portfolio/${HOME_PROJECT_IDS[4]}`);

    fireEvent.pointerDown(getPerson(), { pointerType: 'mouse' });
    expect(followsLink(getPerson())).toBe(true);
    expect(screen.queryByRole('button', { name: '소개로 돌아가기' })).toBeNull();
  });

  it('goes back to the introduction with Escape or the button', async () => {
    render(<HomeStage people={people} />);
    fireEvent.pointerDown(getPerson(), { pointerType: 'touch' });
    fireEvent.click(getPerson());
    fireEvent.keyDown(document, { key: 'Escape' });
    await nextFrames();
    expect(isOpen('같이 읽을 사람')).toBe(false);

    fireEvent.click(getPerson());
    const close = screen.getByRole('button', { name: '소개로 돌아가기' });
    close.focus();
    fireEvent.click(close);
    expect(screen.getByRole('link', { name: '다른 이력 보기' })).toHaveFocus();
  });
});

describe('HomePhone', () => {
  it('links every person to the project', () => {
    render(<HomePhone people={people} />);

    const cards = screen.getAllByRole('listitem').filter((item) => item.dataset.id);
    expect(cards.map((card) => card.querySelector('a')?.getAttribute('href'))).toEqual(HOME_PROJECT_IDS.map((id) => `/portfolio/${id}`));
    expect(cards[4]).toHaveTextContent('같이 읽을 사람이 없었다.');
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

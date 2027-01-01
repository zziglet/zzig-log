import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Footer } from '@/components/common/layout/Footer';
import { NavBar } from '@/components/common/layout/NavBar';

const pathname = vi.hoisted(() => ({ current: '/' }));
vi.mock('next/navigation', () => ({ usePathname: () => pathname.current }));

afterEach(cleanup);

describe('NavBar', () => {
  it.each([
    ['/', 'Info'],
    ['/portfolio', 'Portfolio'],
    ['/blog/some-post', 'Blog'],
  ])('marks only the current menu on %s', (path, title) => {
    pathname.current = path;
    render(<NavBar />);

    const links = within(screen.getByRole('navigation', { name: '주 메뉴' })).getAllByRole('link');

    expect(links.map((link) => link.textContent)).toEqual(['Info', 'Portfolio', 'Blog']);
    expect(links.filter((link) => link.getAttribute('aria-current') === 'page').map((link) => link.textContent)).toEqual([title]);
  });
});

describe('Footer', () => {
  it('opens only external sites in a new tab', () => {
    render(<Footer />);

    expect(screen.getByRole('link', { name: 'Github' })).toHaveAttribute('target', '_blank');
    expect(screen.getByRole('link', { name: 'Email' })).not.toHaveAttribute('target');
  });
});

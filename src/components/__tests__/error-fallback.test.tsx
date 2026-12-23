import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ErrorFallback from '@/components/common/ErrorFallback';
import NotFound from '@/app/not-found';

afterEach(() => {
  cleanup();
});

describe('ErrorFallback', () => {
  it('retries and links home', () => {
    const onRetry = vi.fn();
    render(<ErrorFallback description="설명" onRetry={onRetry} />);

    fireEvent.click(screen.getByRole('button', { name: '다시 시도' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('heading', { name: '문제가 발생했습니다' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '홈으로 돌아가기' })).toHaveAttribute('href', '/');
  });

  it('shows only the home link on the 404 page', () => {
    render(<NotFound />);

    expect(screen.getByRole('heading', { name: '페이지를 찾을 수 없습니다' })).toBeInTheDocument();
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByRole('link', { name: '홈으로 돌아가기' })).toHaveAttribute('href', '/');
  });
});

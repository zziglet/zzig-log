import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import Loading from '@/components/common/Loading';

afterEach(() => {
  cleanup();
});

describe('accessibility improvements', () => {
  it('exposes loading status semantics', () => {
    render(<Loading />);

    expect(screen.getByRole('status')).toHaveAttribute('aria-live', 'polite');
    expect(screen.getByText('로딩 중')).toBeInTheDocument();
  });
});

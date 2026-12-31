import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import Loading from '@/components/common/Loading';

afterEach(() => {
  cleanup();
});

describe('accessibility improvements', () => {
  it('exposes loading status semantics', () => {
    render(<Loading />);

    expect(screen.getByRole('status')).toHaveTextContent('불러오는 중입니다');
  });
});

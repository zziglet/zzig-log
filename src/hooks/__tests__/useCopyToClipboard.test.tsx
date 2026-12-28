import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { copyToClipboard } from '@/utils/clipboard';
import { useCopyToClipboard } from '../useCopyToClipboard';

vi.mock('@/utils/clipboard', () => ({ copyToClipboard: vi.fn() }));

function CopyButton() {
  const { copy, ToastUI } = useCopyToClipboard('복사되었습니다!');
  return (
    <>
      <button onClick={() => copy('https://example.com')}>복사</button>
      {ToastUI}
    </>
  );
}

afterEach(() => {
  cleanup();
});

describe('useCopyToClipboard', () => {
  beforeEach(() => {
    vi.mocked(copyToClipboard).mockReset();
  });

  it('copies the text and shows the success message', async () => {
    vi.mocked(copyToClipboard).mockResolvedValue(true);
    render(<CopyButton />);

    fireEvent.click(screen.getByRole('button', { name: '복사' }));

    expect(await screen.findByText('복사되었습니다!')).toBeTruthy();
    expect(copyToClipboard).toHaveBeenCalledWith('https://example.com');
  });

  it('does not show the success message when copying fails', async () => {
    vi.mocked(copyToClipboard).mockResolvedValue(false);
    render(<CopyButton />);

    fireEvent.click(screen.getByRole('button', { name: '복사' }));

    await waitFor(() => expect(copyToClipboard).toHaveBeenCalled());
    expect(screen.queryByText('복사되었습니다!')).toBeNull();
  });
});

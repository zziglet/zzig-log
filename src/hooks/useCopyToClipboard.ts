import { useToast } from '@/components/common/Toast';
import { copyToClipboard } from '@/utils/clipboard';

/** 텍스트를 복사하고, 성공하면 토스트를 띄운다. 호출하는 컴포넌트가 ToastUI를 렌더링해야 한다. */
export function useCopyToClipboard(successMessage: string) {
  const { showToast, ToastUI } = useToast();

  const copy = async (text: string) => {
    const success = await copyToClipboard(text);
    if (success) showToast(successMessage);
  };

  return { copy, ToastUI };
}

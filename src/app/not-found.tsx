import { Metadata } from 'next';
import ErrorFallback from '@/components/common/ErrorFallback';

export const metadata: Metadata = {
  title: '404 - Page Not Found',
  description: '찾으시는 페이지를 찾을 수 없습니다.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return <ErrorFallback title="페이지를 찾을 수 없습니다" description="입력하신 URL이 정확한지 확인하거나 홈으로 돌아가세요." />;
}

'use client';

import ErrorFallback from '@/components/common/ErrorFallback';

export default function BlogError({ reset }: { error: Error; reset: () => void }) {
  return <ErrorFallback description="블로그를 불러오는 중 오류가 발생했습니다." onRetry={reset} />;
}

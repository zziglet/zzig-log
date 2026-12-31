'use client';

import ErrorFallback from '@/components/common/ErrorFallback';
import InkFilter from '@/components/illustration/InkFilter';
import { gaegu, handSite, suit } from '@/styles/fonts';
import '@/styles/globals.css';

/** 루트 레이아웃까지 대체하므로 폰트와 전역 스타일을 직접 불러온다. */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="ko" className={`${suit.variable} ${handSite.variable} ${gaegu.variable}`}>
      <body>
        <InkFilter />
        <ErrorFallback title="예상치 못한 오류가 발생했습니다" description="잠시 후 다시 시도해주세요." onRetry={reset} reloadOnHome />
      </body>
    </html>
  );
}

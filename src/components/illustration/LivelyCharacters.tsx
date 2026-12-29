'use client';

import { ReactNode, useRef } from 'react';
import { useAnimationLoop } from '@/hooks/useAnimationLoop';

/** 안에 있는 인물들이 마우스를 바라보고 고개를 살짝 까딱이게 한다. */
function LivelyCharacters({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useAnimationLoop(({ time, still, pointer }) => {
    const figures = [...(rootRef.current?.querySelectorAll<SVGSVGElement>('[data-character]') ?? [])];
    // 위치를 모두 읽은 뒤에 한꺼번에 바꿔야 레이아웃을 여러 번 계산하지 않는다.
    const rects = figures.map((figure) => figure.getBoundingClientRect());

    figures.forEach((figure, index) => {
      const rect = rects[index];
      if (rect.width === 0 || rect.top > window.innerHeight || rect.bottom < 0) return;

      const dx = pointer ? pointer.x - (rect.left + rect.width * 0.5) : index % 2 ? 1 : -1;
      const dy = pointer ? pointer.y - (rect.top + rect.height * 0.3) : 0.2;
      const angle = Math.atan2(dy, dx);
      const reach = pointer ? Math.min(1, Math.hypot(dx, dy) / 90) : 0.5;
      const nod = still ? 0 : Math.sin(time / 900 + index * 1.7) * 1.2;

      figure
        .querySelector('[data-eyes]')
        ?.setAttribute('transform', `translate(${(Math.cos(angle) * 4.6 * reach).toFixed(1)} ${(Math.sin(angle) * 3.6 * reach).toFixed(1)})`);
      figure.querySelector('[data-head]')?.setAttribute('transform', `rotate(${(Math.cos(angle) * 3 * reach + nod).toFixed(2)} 0 -122)`);
    });
  });

  return <div ref={rootRef}>{children}</div>;
}

export default LivelyCharacters;

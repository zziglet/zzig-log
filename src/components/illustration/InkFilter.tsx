'use client';

import { useEffect, useRef } from 'react';

const INK_FILTER_ID = 'ink-line';
const REDRAW_INTERVAL = 240;

/** 손으로 그린 선처럼 보이게 하는 그림 묶음. InkFilter가 화면에 한 번 있어야 한다. */
export const INK_GROUP_PROPS = { filter: `url(#${INK_FILTER_ID})`, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** 선을 살짝 떨리게 하는 필터. 움직임 줄이기 설정에서는 선이 멈춰 있다. */
function InkFilter() {
  const noiseRef = useRef<SVGFETurbulenceElement>(null);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number | undefined;
    let seed = 0;

    const update = () => {
      window.clearInterval(timer);
      if (query.matches) return;
      timer = window.setInterval(() => {
        seed = (seed + 1) % 4;
        noiseRef.current?.setAttribute('seed', String(seed + 1));
      }, REDRAW_INTERVAL);
    };

    update();
    query.addEventListener('change', update);
    return () => {
      window.clearInterval(timer);
      query.removeEventListener('change', update);
    };
  }, []);

  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
      <filter id={INK_FILTER_ID} x="-15%" y="-10%" width="130%" height="120%">
        <feTurbulence ref={noiseRef} type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="1" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.4" />
      </filter>
    </svg>
  );
}

export default InkFilter;

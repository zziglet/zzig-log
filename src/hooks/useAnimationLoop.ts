import { useEffect, useEffectEvent } from 'react';

export interface AnimationFrame {
  time: number;
  /** 움직임 줄이기 설정이 켜져 있으면 true. 이때는 포인터나 스크롤이 움직일 때만 한 번씩 그린다. */
  still: boolean;
  /** 화면 기준 마우스 위치. 터치 기기이거나 마우스가 화면 밖이면 null이다. */
  pointer: { x: number; y: number } | null;
}

export function useAnimationLoop(draw: (frame: AnimationFrame) => void) {
  const onFrame = useEffectEvent(draw);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pointer: AnimationFrame['pointer'] = null;
    let request = 0;

    const run = (time: number) => {
      request = 0;
      onFrame({ time, still: query.matches, pointer });
      if (!query.matches) schedule();
    };
    const schedule = () => {
      if (!request) request = requestAnimationFrame(run);
    };
    const handleMove = (event: PointerEvent) => {
      pointer = event.pointerType === 'touch' ? null : { x: event.clientX, y: event.clientY };
      schedule();
    };
    const handleLeave = () => {
      pointer = null;
      schedule();
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleLeave);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    query.addEventListener('change', schedule);
    schedule();

    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      query.removeEventListener('change', schedule);
    };
  }, []);
}

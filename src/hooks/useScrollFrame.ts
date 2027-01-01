import { useEffect, useEffectEvent } from 'react';

/** 처음 한 번, 그리고 스크롤하거나 창 크기가 바뀔 때마다 화면을 그리기 직전에 한 번씩 부른다. */
export function useScrollFrame(update: () => void) {
  const onFrame = useEffectEvent(update);

  useEffect(() => {
    let request = 0;
    const run = () => {
      request = 0;
      onFrame();
    };
    const schedule = () => {
      if (!request) request = requestAnimationFrame(run);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
}

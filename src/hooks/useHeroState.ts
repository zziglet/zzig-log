import { RefObject, useEffect, useState } from 'react';
import { theme } from '@/styles/theme';

/**
 * 하늘색 면이 NavBar 바로 아래에 있는지 알려 준다. data-hero에 넣으면 그동안 NavBar도 하늘색이 된다.
 * @param initial 페이지가 열렸을 때 이미 NavBar 아래에 있는 면이면 true
 */
export function useHeroState(ref: RefObject<HTMLElement | null>, initial: boolean): 'visible' | 'passed' {
  const [isVisible, setIsVisible] = useState(initial);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    // 화면 전체가 아니라 NavBar 바로 아래의 좁은 띠에 닿을 때만 본다.
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      rootMargin: `-${theme.layout.navBarHeight.desktop} 0px -80% 0px`,
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, [ref]);

  return isVisible ? 'visible' : 'passed';
}

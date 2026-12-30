'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';
import GroundLine from '@/components/illustration/GroundLine';
import { theme } from '@/styles/theme';

const Section = styled.section`
  position: relative;
  z-index: 1;
  background-color: ${theme.colors.sky};
`;

/** 페이지 맨 위의 하늘색 면. 화면에 보이는 동안 NavBar도 같은 색이 된다. (NavBar의 data-hero 참고) */
function PageHero({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      rootMargin: `-${theme.layout.navBarHeight.desktop} 0px 0px 0px`,
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <Section ref={sectionRef} data-hero={isVisible ? 'visible' : 'passed'}>
      {children}
      <GroundLine />
    </Section>
  );
}

export default PageHero;

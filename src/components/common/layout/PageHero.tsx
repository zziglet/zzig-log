'use client';

import { ReactNode, useRef } from 'react';
import styled from '@emotion/styled';
import GroundLine from '@/components/illustration/GroundLine';
import { useHeroState } from '@/hooks/useHeroState';
import { theme } from '@/styles/theme';

const Section = styled.section`
  position: relative;
  z-index: 1;
  /* 브라우저를 축소했을 때 NavBar와의 사이에 틈이 보이지 않게 겹친다. */
  margin-top: -1px;
  padding-top: 1px;
  background-color: ${theme.colors.sky};
`;

/** 페이지 맨 위의 하늘색 면 */
function PageHero({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const heroState = useHeroState(sectionRef, true);

  return (
    <Section ref={sectionRef} data-hero={heroState}>
      {children}
      <GroundLine />
    </Section>
  );
}

export default PageHero;

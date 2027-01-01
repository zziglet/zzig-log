'use client';

import styled from '@emotion/styled';
import PageFrame from '@/components/common/layout/PageFrame';
import PageHero from '@/components/common/layout/PageHero';
import Character from '@/components/illustration/Character';
import WalkingCat from '@/components/illustration/WalkingCat';
import { theme } from '@/styles/theme';

const Inner = styled(PageFrame)`
  height: clamp(218px, calc(44vh - 72px), 298px);
  padding-top: clamp(16px, 5vh, 36px);
`;

const Title = styled.h1`
  margin: 0;
  ${theme.handwriting}
  font-size: clamp(42px, 6.4vw, 86px);
  line-height: 1.12;
`;

const Me = styled.div`
  position: absolute;
  right: clamp(16px, 6vw, 90px);
  bottom: -2px;
  width: clamp(84px, 9vw, 116px);
`;

const HeroCat = styled(WalkingCat)`
  bottom: -2px;
  width: clamp(48px, 5vw, 62px);
`;

function PortfolioHero() {
  return (
    <PageHero>
      <Inner>
        <Title>
          누군가의 불편에서
          <br />
          시작한 일들
        </Title>
      </Inner>
      <Me>
        <Character name="me" />
      </Me>
      <HeroCat follow="pointer" />
    </PageHero>
  );
}

export default PortfolioHero;

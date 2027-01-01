'use client';

import styled from '@emotion/styled';
import PageFrame from '@/components/common/layout/PageFrame';
import PageHero from '@/components/common/layout/PageHero';
import DeskLamp from '@/components/illustration/DeskLamp';
import WalkingCat from '@/components/illustration/WalkingCat';
import { theme } from '@/styles/theme';

const Inner = styled(PageFrame)`
  height: clamp(320px, calc(58vh - 72px), 408px);
  padding-top: clamp(16px, 5vh, 48px);
`;

const Title = styled.h1`
  margin: 0;
  ${theme.handwriting}
  font-size: clamp(42px, 6.4vw, 86px);
  line-height: 1.12;
`;

const Lamp = styled(DeskLamp)`
  position: absolute;
  right: clamp(16px, 8vw, 130px);
  bottom: 1px;
  width: clamp(210px, 36vw, 440px);
`;

const HeroCat = styled(WalkingCat)`
  bottom: -2px;
  width: clamp(48px, 5vw, 62px);
`;

function BlogHero() {
  return (
    <PageHero>
      <Inner>
        <Title>
          경험한 만큼
          <br />
          적어 둡니다
        </Title>
      </Inner>
      <Lamp />
      <HeroCat follow="pointer" />
    </PageHero>
  );
}

export default BlogHero;

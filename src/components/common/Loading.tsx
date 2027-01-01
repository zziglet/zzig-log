'use client';

import styled from '@emotion/styled';
import PageFrame from '@/components/common/layout/PageFrame';
import PageHero from '@/components/common/layout/PageHero';
import WalkingCat from '@/components/illustration/WalkingCat';
import { theme } from '@/styles/theme';

/** 글이 열릴 때 푸터가 크게 움직이지 않도록 한 화면을 채운다. */
const Container = styled.div`
  min-height: 100vh;
`;

const Inner = styled(PageFrame)`
  display: flex;
  align-items: center;
  height: clamp(218px, calc(44vh - 72px), 298px);
`;

const Message = styled.p`
  margin: 0;
  ${theme.handwriting}
  font-size: clamp(26px, 3.4vw, 40px);
`;

const LoadingCat = styled(WalkingCat)`
  bottom: -2px;
  width: clamp(48px, 5vw, 62px);
`;

function Loading() {
  return (
    <Container>
      <PageHero>
        <Inner>
          <Message role="status">불러오는 중입니다</Message>
        </Inner>
        <LoadingCat follow="wander" />
      </PageHero>
    </Container>
  );
}

export default Loading;

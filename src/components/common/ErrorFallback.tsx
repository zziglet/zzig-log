'use client';

import { MouseEvent } from 'react';
import styled from '@emotion/styled';
import PageFrame from '@/components/common/layout/PageFrame';
import PageHero from '@/components/common/layout/PageHero';
import Character from '@/components/illustration/Character';
import WalkingCat from '@/components/illustration/WalkingCat';
import { theme } from '@/styles/theme';
import LineLink, { LineButton } from './LineLink';

const Inner = styled(PageFrame)`
  min-height: clamp(300px, 68vh, 620px);
  padding-top: clamp(16px, 8vh, 72px);
  padding-bottom: 32px;

  /* 좁은 화면에서는 캐릭터가 글 아래에 선다. */
  ${theme.media.mobile} {
    padding-bottom: 190px;
  }
`;

const Title = styled.h1`
  margin: 0;
  ${theme.handwriting}
  font-size: clamp(34px, 5.4vw, 68px);
  line-height: 1.15;
`;

const Description = styled.p`
  margin: 16px 0 20px;
  font-size: 15px;
  line-height: 1.7;
  color: ${theme.colors.moss};
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px 28px;
`;

const Me = styled.div`
  position: absolute;
  right: clamp(16px, 8vw, 130px);
  bottom: -2px;
  width: clamp(130px, 17vw, 210px);
`;

const HeroCat = styled(WalkingCat)`
  bottom: -2px;
  width: clamp(48px, 5vw, 62px);
`;

interface ErrorFallbackProps {
  title?: string;
  description: string;
  /** 없으면 다시 시도 버튼을 숨긴다. (예: 404) */
  onRetry?: () => void;
  /** 홈 이동 시 페이지를 새로 불러온다. 전역 에러 화면은 클라이언트 이동만으로는 사라지지 않는다. */
  reloadOnHome?: boolean;
}

function ErrorFallback({ title = '문제가 발생했습니다', description, onRetry, reloadOnHome = false }: ErrorFallbackProps) {
  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!reloadOnHome) return;
    event.preventDefault();
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- 전역 에러 상태를 지우려면 전체 새로고침이 필요하다.
    window.location.assign('/');
  };

  return (
    <PageHero>
      {/* 스트리밍 때문에 오류 페이지도 200으로 응답되므로, 검색엔진이 색인하지 않게 한다. */}
      <meta name="robots" content="noindex" />
      <Inner>
        <Title>{title}</Title>
        <Description>{description}</Description>
        <Actions>
          {onRetry && (
            <LineButton type="button" onClick={onRetry}>
              다시 시도
            </LineButton>
          )}
          <LineLink href="/" onClick={handleHomeClick}>
            홈으로 돌아가기
          </LineLink>
        </Actions>
      </Inner>
      <Me>
        <Character name="me" />
      </Me>
      <HeroCat follow="pointer" />
    </PageHero>
  );
}

export default ErrorFallback;

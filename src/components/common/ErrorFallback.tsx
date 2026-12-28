'use client';

import { MouseEvent } from 'react';
import styled from '@emotion/styled';
import { theme } from '@/styles/theme';
import Link from 'next/link';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  gap: 16px;
  padding: 40px 20px;
`;

const Title = styled.h2`
  font-size: ${theme.textSizes.heading['2xl']};
  font-weight: 700;
  color: ${theme.colors.text.title};
  margin: 0;
`;

const Description = styled.p`
  font-size: ${theme.textSizes.body.md};
  color: ${theme.colors.text.disabled};
  margin: 0;
  text-align: center;
`;

const RetryButton = styled.button`
  padding: 12px 24px;
  border-radius: 12px;
  background-color: ${theme.colors.cream[600]};
  color: white;
  font-size: ${theme.textSizes.body.sm};
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${theme.colors.cream[700]};
  }
`;

const HomeLink = styled(Link)`
  font-size: ${theme.textSizes.body.sm};
  color: ${theme.colors.peach[500]};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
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
    <Container>
      {/* 스트리밍 때문에 오류 페이지도 200으로 응답되므로, 검색엔진이 색인하지 않게 한다. */}
      <meta name="robots" content="noindex" />
      <Title>{title}</Title>
      <Description>{description}</Description>
      {onRetry && <RetryButton onClick={onRetry}>다시 시도</RetryButton>}
      <HomeLink href="/" onClick={handleHomeClick}>
        홈으로 돌아가기
      </HomeLink>
    </Container>
  );
}

export default ErrorFallback;

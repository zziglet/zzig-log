'use client';

import { ReactNode, useRef } from 'react';
import styled from '@emotion/styled';
import { useScrollFrame } from '@/hooks/useScrollFrame';
import { theme } from '@/styles/theme';

const Body = styled.div`
  min-width: 0;

  strong {
    font-weight: 700;
  }

  strong:not(:is(h1, h2, h3, h4) *) {
    background: linear-gradient(${theme.colors.butter}, ${theme.colors.butter}) 0 78% / 0% 42% no-repeat;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
    transition: background-size 0.8s 0.1s;
  }

  strong[data-read]:not(:is(h1, h2, h3, h4) *) {
    background-size: 100% 42%;
  }

  @media (prefers-reduced-motion: reduce) {
    strong:not(:is(h1, h2, h3, h4) *) {
      transition: none;
    }
  }
`;

/** 글 안의 굵은 글씨에, 읽는 위치까지 내려왔을 때 형광펜을 칠한다. */
function HighlightedText({ children }: { children: ReactNode }) {
  const bodyRef = useRef<HTMLDivElement>(null);

  useScrollFrame(() => {
    const unread = [...(bodyRef.current?.querySelectorAll<HTMLElement>('strong:not([data-read])') ?? [])];
    unread.filter((text) => text.getBoundingClientRect().top < window.innerHeight * 0.8).forEach((text) => text.setAttribute('data-read', ''));
  });

  return <Body ref={bodyRef}>{children}</Body>;
}

export default HighlightedText;

'use client';

import { useState } from 'react';
import styled from '@emotion/styled';
import { useScrollFrame } from '@/hooks/useScrollFrame';
import { theme } from '@/styles/theme';
import { MarkdownHeading } from '@/utils/markdown';

/** 소제목이 화면 위에서 이 거리 안으로 들어오면 읽는 중으로 본다. 고정 내비게이션 높이보다 커야 한다. */
const ACTIVE_OFFSET = 140;

const CompactToc = styled.details`
  margin-bottom: 40px;
  padding: 6px 0;
  border-block: 2px solid ${theme.colors.border.light};

  summary {
    ${theme.handwriting}
    font-size: 24px;
    line-height: 44px;
  }

  &[open] {
    padding-bottom: 14px;
  }

  ${theme.media.desktop} {
    display: none;
  }
`;

const SideToc = styled.nav`
  display: none;

  ${theme.media.desktop} {
    display: block;
    order: 1;
    align-self: start;
    position: sticky;
    top: 110px;
    max-height: calc(100vh - 180px);
    overflow-y: auto;
  }
`;

const SideTitle = styled.p`
  margin: 0 0 6px;
  ${theme.handwriting}
  font-size: 24px;
`;

const List = styled.ol`
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Item = styled.li<{ $depth: number }>`
  padding-left: ${({ $depth }) => $depth * 14}px;
`;

const HeadingLink = styled.a`
  display: block;
  padding: 10px 0;
  font-size: 14px;
  line-height: 1.6;
  color: ${theme.colors.moss};

  span {
    background: linear-gradient(${theme.colors.butter}, ${theme.colors.butter}) 0 80% / 0% 40% no-repeat;
    transition: background-size 0.4s;
  }

  &[aria-current] {
    font-weight: 700;
    color: ${theme.colors.ink};
  }

  &[aria-current] span {
    background-size: 100% 40%;
  }

  ${theme.media.desktop} {
    padding: 6px 0;
  }

  @media (prefers-reduced-motion: reduce) {
    span {
      transition: none;
    }
  }
`;

function findActiveId(headings: MarkdownHeading[]): string | null {
  const { scrollHeight } = document.documentElement;
  const isAtBottom = scrollHeight > window.innerHeight && window.innerHeight + window.scrollY >= scrollHeight - 2;
  if (isAtBottom) return headings.at(-1)?.id ?? null;

  return headings.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= ACTIVE_OFFSET).at(-1)?.id ?? null;
}

interface TableOfContentsProps {
  headings: MarkdownHeading[];
}

function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  useScrollFrame(() => setActiveId(findActiveId(headings)));

  // 글마다 시작하는 소제목 단계(##, ###)가 달라 가장 큰 단계를 기준으로 들여쓴다.
  const topLevel = Math.min(...headings.map(({ level }) => level));

  const list = (
    <List>
      {headings.map(({ id, text, level }) => (
        <Item key={id} $depth={level - topLevel}>
          <HeadingLink href={`#${id}`} aria-current={id === activeId ? 'location' : undefined}>
            <span>{text}</span>
          </HeadingLink>
        </Item>
      ))}
    </List>
  );

  return (
    <>
      <CompactToc>
        <summary>목차</summary>
        {list}
      </CompactToc>
      <SideToc aria-label="목차">
        <SideTitle aria-hidden="true">목차</SideTitle>
        {list}
      </SideToc>
    </>
  );
}

export default TableOfContents;

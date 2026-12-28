'use client';

import { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import { theme } from '@/styles/theme';
import { MarkdownHeading } from '@/utils/markdown';

/** 소제목이 화면 위에서 이 거리 안으로 들어오면 읽는 중으로 본다. 고정 내비게이션 높이보다 커야 한다. */
const ACTIVE_OFFSET = 140;

const CompactToc = styled.details`
  margin: 8px 0 16px;
  padding: 14px 18px;
  border-radius: 12px;
  background-color: ${theme.colors.background.layer2};

  summary {
    font-size: ${theme.textSizes.body.md};
    font-weight: 700;
    color: ${theme.colors.cream[700]};
    cursor: pointer;
  }

  &[open] summary {
    margin-bottom: 12px;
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
    top: calc(${theme.layout.navBarHeight.desktop} + 16px);
    max-height: calc(100vh - ${theme.layout.navBarHeight.desktop} - 48px);
    margin-top: 40px;
    padding-left: 20px;
    border-left: 1px solid ${theme.colors.border.light};
    overflow-y: auto;
  }
`;

const SideTitle = styled.p`
  margin: 0 0 12px;
  font-size: ${theme.textSizes.body.sm};
  font-weight: 700;
  color: ${theme.colors.cream[700]};
`;

const List = styled.ol`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Item = styled.li<{ $depth: number }>`
  padding-left: ${({ $depth }) => $depth * 14}px;
`;

const HeadingLink = styled.a`
  display: block;
  font-size: ${theme.textSizes.body.sm};
  line-height: 1.5;
  color: ${theme.colors.cream[600]};
  transition: color 0.2s;

  &:hover {
    color: ${theme.colors.cream[800]};
  }

  &[aria-current] {
    font-weight: 700;
    color: ${theme.colors.peach[600]};
  }
`;

function findActiveId(headings: MarkdownHeading[]): string | null {
  const { scrollHeight } = document.documentElement;
  const isAtBottom = scrollHeight > window.innerHeight && window.innerHeight + window.scrollY >= scrollHeight - 2;
  if (isAtBottom) return headings.at(-1)?.id ?? null;

  return headings.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= ACTIVE_OFFSET).at(-1)?.id ?? null;
}

function useActiveHeading(headings: MarkdownHeading[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActiveId(findActiveId(headings)));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [headings]);

  return activeId;
}

interface TableOfContentsProps {
  headings: MarkdownHeading[];
}

function TableOfContents({ headings }: TableOfContentsProps) {
  const activeId = useActiveHeading(headings);
  // 글마다 시작하는 소제목 단계(##, ###)가 달라 가장 큰 단계를 기준으로 들여쓴다.
  const topLevel = Math.min(...headings.map(({ level }) => level));

  const list = (
    <List>
      {headings.map(({ id, text, level }) => (
        <Item key={id} $depth={level - topLevel}>
          <HeadingLink href={`#${id}`} aria-current={id === activeId ? 'location' : undefined}>
            {text}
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

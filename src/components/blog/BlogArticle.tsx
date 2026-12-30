'use client';

import { ReactNode } from 'react';
import styled from '@emotion/styled';
import TableOfContents from '@/components/blog/TableOfContents';
import HighlightedText from '@/components/common/HighlightedText';
import { theme } from '@/styles/theme';
import { MarkdownHeading } from '@/utils/markdown';

/** 소제목이 이보다 적으면 목차가 본문보다 눈에 띄어 표시하지 않는다. */
const MIN_HEADINGS = 3;

const Layout = styled.div`
  ${theme.media.desktop} {
    display: grid;
    grid-template-columns: minmax(0, 740px) 250px;
    justify-content: space-between;
    gap: 0 clamp(40px, 6vw, 88px);
  }
`;

const ArticleBody = styled.div`
  min-width: 0;
  font-size: 16px;
  line-height: 1.95;
  overflow-wrap: anywhere;

  @media (min-width: 768px) {
    font-size: 17px;
  }

  h1,
  h2,
  h3 {
    margin: 68px 0 20px;
    font-size: clamp(23px, 2.3vw, 29px);
    font-weight: 700;
    line-height: 1.45;
    /* 목차로 이동했을 때 고정된 내비게이션에 소제목이 가려지지 않게 한다. */
    scroll-margin-top: calc(${theme.layout.navBarHeight.desktop} + 16px);
  }

  h3 {
    margin-top: 48px;
    font-size: clamp(20px, 1.9vw, 23px);
  }

  :is(h1, h2, h3):first-child {
    margin-top: 0;
  }

  p {
    margin: 0 0 24px;
  }

  ul,
  ol {
    margin: 0 0 24px;
    padding-left: 24px;
  }

  li {
    margin-bottom: 8px;
  }

  li > :is(ul, ol) {
    margin: 8px 0 0;
  }

  a {
    border-bottom: 2px solid ${theme.colors.olive};
  }

  hr {
    margin: 48px 0;
    border: 0;
    border-top: 2px solid ${theme.colors.border.light};
  }

  figure {
    margin: 34px 0;
  }

  figcaption {
    margin-top: 10px;
    font-size: 13px;
    color: ${theme.colors.moss};
  }

  img {
    background-color: #fff;
    ${theme.inkFrame}
    /* Notion 캡션으로 폭을 정한 이미지에는 둥근 모서리가 인라인으로 붙어 있다. */
    border-radius: 9px 12px 8px 13px / 12px 8px 13px 9px !important;
  }

  blockquote {
    margin: 24px 0;
    padding-left: 18px;
    border-left: 4px solid ${theme.colors.olive};
  }

  blockquote > :last-child {
    margin-bottom: 0;
  }

  table {
    display: block;
    max-width: 100%;
    margin: 0 0 24px;
    overflow-x: auto;
    border-collapse: collapse;
  }

  th,
  td {
    padding: 8px 12px;
    text-align: left;
    border: 1px solid ${theme.colors.border.medium};
  }

  code {
    padding: 2px 6px;
    font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
    font-size: 0.88em;
    background-color: #eceed8;
    border-radius: 4px;
  }

  pre {
    margin: 24px 0;
    padding: 18px 20px;
    overflow-x: auto;
    line-height: 1.6;
    color: ${theme.colors.paper};
    background-color: ${theme.colors.ink};
    border-radius: 9px 12px 8px 13px / 12px 8px 13px 9px;
  }

  pre code {
    padding: 0;
    font-size: 14px;
    background: none;
  }

  .hljs-comment,
  .hljs-quote {
    color: #b3b69c;
    font-style: italic;
  }

  .hljs-keyword,
  .hljs-selector-tag,
  .hljs-literal,
  .hljs-type,
  .hljs-name {
    color: #f0a878;
  }

  .hljs-string,
  .hljs-regexp,
  .hljs-symbol,
  .hljs-addition {
    color: #b5cf7c;
  }

  .hljs-title,
  .hljs-section,
  .hljs-attribute {
    color: #f2d06b;
  }

  .hljs-number,
  .hljs-built_in,
  .hljs-attr,
  .hljs-variable,
  .hljs-template-variable,
  .hljs-selector-class,
  .hljs-selector-id {
    color: #8fc7d9;
  }

  .hljs-meta,
  .hljs-tag {
    color: #cfd1b4;
  }

  .hljs-deletion {
    color: #f29384;
  }
`;

interface BlogArticleProps {
  headings: MarkdownHeading[];
  children: ReactNode;
}

function BlogArticle({ headings, children }: BlogArticleProps) {
  return (
    <Layout>
      {headings.length >= MIN_HEADINGS && <TableOfContents headings={headings} />}
      <HighlightedText>
        <ArticleBody>{children}</ArticleBody>
      </HighlightedText>
    </Layout>
  );
}

export default BlogArticle;

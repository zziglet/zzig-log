'use client';

import { ReactNode } from 'react';
import styled from '@emotion/styled';
import TableOfContents from '@/components/blog/TableOfContents';
import { MarkdownBody } from '@/styles/shared.styles';
import { theme } from '@/styles/theme';
import { MarkdownHeading } from '@/utils/markdown';

/** 소제목이 이보다 적으면 목차가 본문보다 눈에 띄어 표시하지 않는다. */
const MIN_HEADINGS = 3;

const Layout = styled.div<{ $hasToc: boolean }>`
  ${theme.media.desktop} {
    ${({ $hasToc }) => $hasToc && 'display: grid; grid-template-columns: minmax(0, 1fr) 220px; gap: 56px;'}
  }
`;

const ArticleBody = styled(MarkdownBody)`
  min-width: 0;

  h1,
  h2,
  h3 {
    /* 목차로 이동했을 때 고정된 내비게이션에 소제목이 가려지지 않게 한다. */
    scroll-margin-top: calc(${theme.layout.navBarHeight.mobile} + 16px);

    ${theme.media.tablet} {
      scroll-margin-top: calc(${theme.layout.navBarHeight.tablet} + 16px);
    }

    ${theme.media.desktop} {
      scroll-margin-top: calc(${theme.layout.navBarHeight.desktop} + 16px);
    }
  }

  pre {
    margin: 24px 0;
    padding: 16px 20px;
    border-radius: 12px;
    background-color: ${theme.colors.cream[950]};
    color: ${theme.colors.cream[50]};
    line-height: 1.6;
    overflow-x: auto;
  }

  pre code {
    font-size: 14px;
  }

  .hljs-comment,
  .hljs-quote {
    color: ${theme.colors.cream[400]};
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
    color: ${theme.colors.cream[300]};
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
  const hasToc = headings.length >= MIN_HEADINGS;

  return (
    <Layout $hasToc={hasToc}>
      {hasToc && <TableOfContents headings={headings} />}
      <ArticleBody>{children}</ArticleBody>
    </Layout>
  );
}

export default BlogArticle;

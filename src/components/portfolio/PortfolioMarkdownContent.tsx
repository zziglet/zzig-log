'use client';

import styled from '@emotion/styled';
import ReactMarkdown, { Components } from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import { theme } from '@/styles/theme';
import rehypeProjectStory from './rehypeProjectStory';

const PortfolioMarkdownBody = styled.div`
  width: 100%;
  min-width: 0;
  overflow-wrap: anywhere;
  font-size: 16px;
  line-height: 1.8;

  > :first-of-type {
    margin-top: 0;
  }

  h1,
  h2,
  h3 {
    margin: 96px 0 24px;
    font-size: clamp(24px, 2.6vw, 33px);
    font-weight: 700;
    line-height: 1.4;
  }

  /* 큰 제목 바로 아래의 소제목은 붙여 둔다. */
  h2 + h3 {
    margin-top: 0;
  }

  h2 {
    margin-bottom: 20px;
    font-size: 15px;
    font-weight: 400;
    color: ${theme.colors.moss};
  }

  p {
    margin: 0 0 20px;
  }

  ul,
  ol {
    margin: 0 0 20px;
    padding-left: 22px;
  }

  li {
    margin-bottom: 8px;
  }

  li > ul,
  li > ol {
    margin: 8px 0 0;
  }

  /* 문제, 해결, 결과 */
  ul:has(> [data-beat]) {
    padding: 0;
  }

  [data-beat] {
    display: grid;
    grid-template-columns: 120px minmax(0, 1fr);
    gap: 0 24px;
    margin: 0;
    padding: 26px 0;
    list-style: none;
    border-top: 2px solid ${theme.colors.border.light};
  }

  [data-beat] > h4 {
    margin: 0;
    ${theme.handwriting}
    font-size: 25px;
    line-height: 1.3;
  }

  [data-beat] > :not(h4) {
    grid-column: 2;
    margin: 0;
  }

  [data-beat] > ul {
    padding: 0;
    list-style: none;
  }

  [data-beat] > ul > li:last-child {
    margin-bottom: 0;
  }

  [data-beat] ul ul {
    list-style: disc;
    font-size: 15px;
    color: ${theme.colors.moss};
  }

  img {
    margin: 0 0 24px;
    background-color: #fff;
    border: 2.5px solid ${theme.colors.ink};
    /* Notion 캡션으로 폭을 정한 이미지에는 둥근 모서리가 인라인으로 붙어 있다. */
    border-radius: 9px 12px 8px 13px / 12px 8px 13px 9px !important;
  }

  li img {
    margin: 12px 0;
  }

  a {
    border-bottom: 2px solid ${theme.colors.olive};
  }

  code {
    padding: 2px 6px;
    font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
    font-size: 0.88em;
    background-color: #eceed8;
    border-radius: 4px;
  }

  pre {
    max-width: 100%;
    padding: 16px;
    overflow-x: auto;
    background-color: #eceed8;
    border-radius: 8px;
  }

  pre code {
    padding: 0;
    background: none;
  }

  blockquote {
    margin: 24px 0;
    padding-left: 16px;
    border-left: 4px solid ${theme.colors.olive};
  }

  ${theme.media.mobile} {
    h1,
    h2,
    h3 {
      margin-top: 72px;
    }

    [data-beat] {
      display: block;
    }

    [data-beat] > h4 {
      margin-bottom: 10px;
    }
  }
`;

const TableScroll = styled.div`
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  margin-bottom: 16px;

  table {
    width: max-content;
    min-width: 100%;
    border-collapse: collapse;
  }

  th,
  td {
    border: 1px solid ${theme.colors.border.medium};
    padding: 8px 12px;
    text-align: left;
  }
`;

const markdownComponents: Components = {
  table: ({ node, ...props }) => {
    void node;

    return (
      <TableScroll>
        <table {...props} />
      </TableScroll>
    );
  },
};

interface PortfolioMarkdownContentProps {
  content: string;
}

export default function PortfolioMarkdownContent({ content }: PortfolioMarkdownContentProps) {
  return (
    <PortfolioMarkdownBody>
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw, rehypeProjectStory]} components={markdownComponents}>
        {content}
      </ReactMarkdown>
    </PortfolioMarkdownBody>
  );
}

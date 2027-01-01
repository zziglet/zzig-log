import { ReactElement } from 'react';
import Markdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import { MarkdownHeading, rehypeCollectHeadings, rehypeFigures } from '@/utils/markdown';

interface RenderedMarkdown {
  body: ReactElement;
  headings: MarkdownHeading[];
}

/**
 * 서버에서만 호출한다. 마크다운 변환과 하이라이팅 코드가 브라우저 번들에 들어가지 않는다.
 * 목차를 본문과 함께 돌려줘야 해서 Markdown을 JSX 대신 함수로 호출한다. (hook이 없는 동기 함수)
 */
export function renderBlogMarkdown(content: string): RenderedMarkdown {
  const headings: MarkdownHeading[] = [];
  const body = Markdown({
    children: content,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeRaw, rehypeFigures, [rehypeCollectHeadings, headings], rehypeHighlight],
  });

  return { body, headings };
}

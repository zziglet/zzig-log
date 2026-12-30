import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import BlogArticle from '@/components/blog/BlogArticle';
import { renderBlogMarkdown } from '@/components/blog/renderBlogMarkdown';

const content = `## 시작하며

### \`useState\` 정리

\`\`\`typescript
const answer: number = 42;
\`\`\`

\`\`\`plain text
그냥 텍스트
\`\`\`

## 시작하며

#### 목차에 넣지 않는 단계
`;

function renderArticle(markdown: string) {
  const { body, headings } = renderBlogMarkdown(markdown);
  return { headings, ...render(<BlogArticle headings={headings}>{body}</BlogArticle>) };
}

afterEach(() => {
  cleanup();
});

describe('renderBlogMarkdown', () => {
  it('collects h1-h3 headings with unique ids that match the body', () => {
    const { headings, container } = renderArticle(content);

    expect(headings).toEqual([
      { id: '시작하며', text: '시작하며', level: 2 },
      { id: 'usestate-정리', text: 'useState 정리', level: 3 },
      { id: '시작하며-1', text: '시작하며', level: 2 },
    ]);
    headings.forEach(({ id, text }) => expect(container.querySelector(`[id="${id}"]`)).toHaveTextContent(text));
  });

  it('highlights known languages and leaves unknown ones as plain code', () => {
    const { container } = renderArticle(content);
    const [typescript, plain] = container.querySelectorAll('pre code');

    expect(typescript.querySelector('.hljs-keyword')).toHaveTextContent('const');
    expect(plain).toHaveTextContent('그냥 텍스트');
    expect(plain.querySelector('span')).toBeNull();
  });
});

describe('images', () => {
  it('shows the Notion caption under the image only when there is one', () => {
    const { container } = renderArticle('![서비스 화면](/a.png)\n\n![image](/b.png)\n\n글 ![image](/c.png) 사이');

    expect([...container.querySelectorAll('figure')].map((figure) => figure.textContent)).toEqual(['서비스 화면', '']);
    expect(container.querySelector('p img')).toHaveAttribute('src', '/c.png');
  });
});

describe('BlogArticle', () => {
  it('links each table of contents entry to its heading', () => {
    const { container } = renderArticle(content);
    const links = container.querySelectorAll('nav[aria-label="목차"] a');

    expect([...links].map((link) => link.getAttribute('href'))).toEqual(['#시작하며', '#usestate-정리', '#시작하며-1']);
  });

  it('hides the table of contents when there are few headings', () => {
    const { container } = renderArticle('## 하나\n\n본문\n\n## 둘');

    expect(container.querySelector('nav, details')).toBeNull();
  });
});

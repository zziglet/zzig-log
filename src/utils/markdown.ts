import GithubSlugger from 'github-slugger';
import type { ElementContent, Root, RootContent } from 'hast';

export interface MarkdownHeading {
  id: string;
  text: string;
  level: number;
}

const HEADING_LEVELS: Record<string, number> = { h1: 1, h2: 2, h3: 3 };

function getText(node: RootContent | ElementContent): string {
  if (node.type === 'text') return node.value;
  return 'children' in node ? node.children.map(getText).join('') : '';
}

/**
 * 소제목(h1~h3)에 id를 붙이고, 같은 id로 목차 데이터를 모은다.
 * 본문과 목차를 한 번에 만들어 둘의 id가 어긋나지 않게 한다.
 */
export function rehypeCollectHeadings(headings: MarkdownHeading[]) {
  return (tree: Root) => {
    const slugger = new GithubSlugger();

    const visit = (node: Root | RootContent | ElementContent) => {
      if (node.type === 'element' && node.tagName in HEADING_LEVELS) {
        const text = getText(node).trim();
        if (!text) return;

        const id = slugger.slug(text) || slugger.slug('section');
        node.properties.id = id;
        headings.push({ id, text, level: HEADING_LEVELS[node.tagName] });
        return;
      }

      if ('children' in node) node.children.forEach(visit);
    };

    visit(tree);
  };
}

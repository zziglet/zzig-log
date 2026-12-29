import type { Element, ElementContent, Root, RootContent } from 'hast';

const BEATS: Record<string, { label: string; mood: 'worry' | 'relief' }> = {
  '문제 상황': { label: '읽은 불편', mood: 'worry' },
  '해결 과정': { label: '고친 방법', mood: 'relief' },
  결과: { label: '달라진 점', mood: 'relief' },
  '핵심 기여': { label: '핵심 기여', mood: 'relief' },
  '관련 링크': { label: '관련 링크', mood: 'relief' },
};

type Node = RootContent | ElementContent;

const isElement = (node: Node | undefined, ...names: string[]): node is Element => node?.type === 'element' && names.includes(node.tagName);
const isBlank = (node: Node) => node.type === 'text' && !node.value.trim();
const getText = (node: Node): string =>
  node.type === 'text' ? node.value : 'children' in node ? node.children.map((child) => getText(child as Node)).join('') : '';

/** 굵은 글씨로만 이루어진 첫 줄이 있으면 그 줄과 나머지를 나눈다. */
function splitBoldTitle(item: Element): { title: Element; rest: ElementContent[] } | null {
  const children = item.children.filter((child) => !isBlank(child));
  const [first, ...rest] = children;

  if (isElement(first, 'strong') && !(rest[0]?.type === 'text' || isElement(rest[0], 'code', 'a', 'strong', 'em'))) return { title: first, rest };
  if (isElement(first, 'p')) {
    const inline = first.children.filter((child) => !isBlank(child));
    if (inline.length === 1 && isElement(inline[0], 'strong')) return { title: inline[0], rest };
  }
  return null;
}

const heading = (tagName: 'h3' | 'h4', children: ElementContent[]): Element => ({ type: 'element', tagName, properties: {}, children });

function transform(nodes: Node[], depth: number): Node[] {
  return nodes.flatMap((node): Node[] => {
    if (node.type !== 'element') return [node];

    // "1. **제목**"과 따로 떨어진 "**제목**"은 소제목이다.
    if (depth === 0 && isElement(node, 'ol')) {
      const items = node.children.filter((child) => !isBlank(child));
      const titles = items.map((item) => (isElement(item, 'li') ? splitBoldTitle(item) : null));
      if (titles.every((title) => title !== null)) {
        return titles.flatMap(({ title, rest }) => [heading('h3', title.children), ...transform(rest, depth)]);
      }
    }
    if (depth === 0 && isElement(node, 'p')) {
      const bold = splitBoldTitle({ ...node, children: [node] });
      if (bold) return [heading('h3', bold.title.children)];
    }

    if (isElement(node, 'li')) {
      const split = splitBoldTitle(node);
      const beat = split && BEATS[getText(split.title).trim()];
      if (split && beat) {
        const label = heading('h4', [{ type: 'text', value: beat.label }]);
        return [{ ...node, properties: { ...node.properties, 'data-beat': beat.mood }, children: [label, ...split.rest] }];
      }
    }

    return [{ ...node, children: transform(node.children, depth + 1) as ElementContent[] }];
  });
}

/** Notion에 "문제 상황 / 해결 과정 / 결과"로 적은 목록을 이야기 형식으로 바꾼다. 다른 글은 그대로 둔다. */
export default function rehypeProjectStory() {
  return (tree: Root) => {
    tree.children = transform(tree.children, 0) as RootContent[];
  };
}

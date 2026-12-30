import { PortfolioPost } from '@/types/portfolio';

export type PortfolioPlatform = 'web' | 'app';

/** 진행 중인 프로젝트가 먼저, 그다음은 최근에 끝난 순서. 끝난 날이 같으면 늦게 시작한 쪽이 먼저다. */
export function sortPortfolioPosts<T extends Pick<PortfolioPost, 'startDate' | 'endDate'>>(posts: T[]): T[] {
  return [...posts].sort((a, b) => {
    if (a.endDate !== b.endDate) {
      if (!a.endDate) return -1;
      if (!b.endDate) return 1;
      return b.endDate.localeCompare(a.endDate);
    }
    return b.startDate.localeCompare(a.startDate);
  });
}

export function getPlatform(category: string): PortfolioPlatform {
  return /android|ios|mobile|app/i.test(category) ? 'app' : 'web';
}

/** Notion 제목은 "이름 : 수상 내역" 형식일 수 있다. */
export function splitTitle(title: string): { name: string; award: string | null } {
  const [name, ...rest] = title.split(' : ');
  return { name: name.trim(), award: rest.join(' : ').trim() || null };
}

/** 2025-09-23 -> 2025.09 (unit이 day면 2025.09.23) */
export function formatPeriod(startDate: string, endDate: string | null, unit: 'month' | 'day' = 'month'): string {
  const format = (date: string) => date.slice(0, unit === 'month' ? 7 : 10).replaceAll('-', '.');
  const start = format(startDate);
  const end = endDate ? format(endDate) : unit === 'month' ? '지금' : '진행 중';
  return start === end ? start : `${start} – ${end}`;
}

export interface ProjectFact {
  label: string;
  value: string;
  notes: string[];
}

export interface PortfolioSections {
  /** 프로젝트 개요의 글 */
  summary: string;
  /** 개요의 "역할: ..." 목록 */
  facts: ProjectFact[];
  /** 개요에 있던 이미지 */
  images: string;
  /** 개요 다음의 본문 */
  body: string;
}

const OVERVIEW_HEADING = /^## 프로젝트 개요\s*$/m;
const FACT_LINE = /^- ([^:\s][^:]{0,7}):\s+(.+)$/;
const IMAGE_LINE = /^\s*(!\[.*\]\(.+\)|<img\s.*\/>)\s*$/;

/** 본문에서 프로젝트 개요를 떼어 낸다. 개요가 없는 글은 전체가 body로 남는다. */
export function splitPortfolioContent(content: string): PortfolioSections {
  const heading = OVERVIEW_HEADING.exec(content);
  if (!heading || content.slice(0, heading.index).trim()) return { summary: '', facts: [], images: '', body: content };

  const rest = content.slice(heading.index + heading[0].length);
  const nextHeading = rest.search(/^## /m);
  const overview = nextHeading === -1 ? rest : rest.slice(0, nextHeading);

  const summary: string[] = [];
  const images: string[] = [];
  const facts: ProjectFact[] = [];
  let currentFact: ProjectFact | null = null;

  for (const line of overview.split('\n')) {
    const fact = FACT_LINE.exec(line);
    if (IMAGE_LINE.test(line)) images.push(line.trim());
    else if (fact) {
      currentFact = { label: fact[1], value: fact[2], notes: [] };
      facts.push(currentFact);
    } else if (currentFact && /^\s+\S/.test(line)) currentFact.notes.push(line.trim().replace(/^- /, ''));
    else {
      if (line.trim()) currentFact = null;
      summary.push(line);
    }
  }

  return {
    summary: summary.join('\n').trim(),
    facts,
    images: images.join('\n\n'),
    body: nextHeading === -1 ? '' : rest.slice(nextHeading),
  };
}

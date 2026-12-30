/** Notion 제목 앞의 "[회고]"처럼 분류를 적어 둔 부분을 뗀다. 분류는 따로 보여 준다. */
export function stripCategoryPrefix(title: string): string {
  return title.replace(/^\s*\[[^\]]+\]\s*/, '') || title;
}

/** 2026.06.25 -> { day: '6월 25일', year: '2026' } */
export function splitDate(date: string): { day: string; year: string } {
  const [year, month, day] = date.split('.');
  if (!month || !day) return { day: date, year: '' };
  return { day: `${Number(month)}월 ${Number(day)}일`, year };
}

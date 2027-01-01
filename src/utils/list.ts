/** 목록에서 다음에 있는 항목. 마지막 다음은 처음으로 돌아간다. 목록에 없거나 하나뿐이면 null이다. */
export function getNextItem<T extends { id: string }>(items: T[], id: string): T | null {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1 || items.length < 2) return null;
  return items[(index + 1) % items.length];
}

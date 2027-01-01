import { describe, expect, it } from 'vitest';
import { splitDate, stripCategoryPrefix } from '@/utils/blog';
import { getNextItem } from '@/utils/list';

describe('stripCategoryPrefix', () => {
  it.each([
    ['[회고] 2025 돌아보기', '2025 돌아보기'],
    ['배열 [1, 2] 다루기', '배열 [1, 2] 다루기'],
    ['[회고]', '[회고]'],
  ])('%s -> %s', (title, expected) => expect(stripCategoryPrefix(title)).toBe(expected));
});

describe('splitDate', () => {
  it('drops leading zeros and keeps text it cannot read', () => {
    expect(splitDate('2026.06.05')).toEqual({ day: '6월 5일', year: '2026' });
    expect(splitDate('Invalid Date')).toEqual({ day: 'Invalid Date', year: '' });
  });
});

describe('getNextItem', () => {
  const items = [{ id: 'a' }, { id: 'b' }];

  it('wraps around and ignores ids outside the list', () => {
    expect(getNextItem(items, 'a')).toEqual({ id: 'b' });
    expect(getNextItem(items, 'b')).toEqual({ id: 'a' });
    expect(getNextItem(items, 'c')).toBeNull();
    expect(getNextItem([{ id: 'a' }], 'a')).toBeNull();
  });
});

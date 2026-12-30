import { describe, expect, it } from 'vitest';
import { formatPeriod, getPlatform, sortPortfolioPosts, splitPortfolioContent, splitTitle } from '@/utils/portfolio';

describe('sortPortfolioPosts', () => {
  it('puts ongoing projects first, then the latest to end, then the latest to start', () => {
    const posts = [
      { id: 'old', startDate: '2024-09-01', endDate: '2025-01-22' },
      { id: 'tie-early', startDate: '2025-06-01', endDate: '2025-08-30' },
      { id: 'ongoing', startDate: '2025-09-23', endDate: null },
      { id: 'tie-late', startDate: '2025-07-17', endDate: '2025-08-30' },
    ];

    expect(sortPortfolioPosts(posts).map(({ id }) => id)).toEqual(['ongoing', 'tie-late', 'tie-early', 'old']);
    expect(posts[0].id).toBe('old');
  });
});

describe('portfolio labels', () => {
  it.each([
    ['Android Developer', 'app'],
    ['Mobile App Engineer', 'app'],
    ['Frontend Engineer', 'web'],
    ['Etc', 'web'],
  ])('reads the platform of %s', (category, platform) => {
    expect(getPlatform(category)).toBe(platform);
  });

  it('separates the award from the title', () => {
    expect(splitTitle('ReBorn : 학습공동체 장려상')).toEqual({ name: 'ReBorn', award: '학습공동체 장려상' });
    expect(splitTitle('Kioschool')).toEqual({ name: 'Kioschool', award: null });
  });

  it('formats periods', () => {
    expect(formatPeriod('2025-09-23', null)).toBe('2025.09 – 지금');
    expect(formatPeriod('2025-09-23', null, 'day')).toBe('2025.09.23 – 진행 중');
    expect(formatPeriod('2025-08-18', '2025-08-29')).toBe('2025.08');
  });
});

describe('splitPortfolioContent', () => {
  const overview = `
## 프로젝트 개요

![image](/a.png)

첫 문단입니다.

- 역할: Frontend, Designer
    - 디자인 시스템 수립

        ![image](/b.png)

- 기술: React

## 문제 해결 과정

본문`;

  it('separates the summary, facts and images from the body', () => {
    const { summary, facts, images, body } = splitPortfolioContent(overview);

    expect(summary).toBe('첫 문단입니다.');
    expect(facts).toEqual([
      { label: '역할', value: 'Frontend, Designer', notes: ['디자인 시스템 수립'] },
      { label: '기술', value: 'React', notes: [] },
    ]);
    expect(images).toBe('![image](/a.png)\n\n![image](/b.png)');
    expect(body).toBe('## 문제 해결 과정\n\n본문');
  });

  it('keeps content without an overview as it is', () => {
    expect(splitPortfolioContent('## 다른 제목\n\n- 키: 값')).toEqual({ summary: '', facts: [], images: '', body: '## 다른 제목\n\n- 키: 값' });
  });
});

import { describe, expect, it } from 'vitest';
import { HOME_PROJECT_IDS } from '@/constants/portfolio';
import { PortfolioPost } from '@/types/portfolio';
import { getHomePeople } from '@/utils/home';

const createPost = (id: string): PortfolioPost => ({
  id,
  title: '프로젝트',
  description: '',
  thumbnail: '/a.png',
  category: 'Frontend',
  tags: [],
  githubUrl: null,
  webUrl: null,
  startDate: '2025-09-23',
  endDate: null,
  publishedAt: '',
  updatedAt: '',
});

describe('getHomePeople', () => {
  it('keeps the home order whatever order Notion returns', () => {
    const { people, featuredCount } = getHomePeople([...HOME_PROJECT_IDS].reverse().map(createPost));

    expect(people.map(({ id }) => id)).toEqual(HOME_PROJECT_IDS);
    expect(featuredCount).toBe(3);
    expect(people[0]).toMatchObject({ name: 'Kioschool', period: '2025.09 – 지금', thumbnail: '/a.png' });
  });

  it('leaves out projects removed from Notion and ones without a home story', () => {
    const { people, featuredCount } = getHomePeople([createPost(HOME_PROJECT_IDS[0]), createPost(HOME_PROJECT_IDS[4]), createPost('new-project')]);

    expect(people.map(({ id }) => id)).toEqual([HOME_PROJECT_IDS[0], HOME_PROJECT_IDS[4]]);
    expect(featuredCount).toBe(1);
  });
});

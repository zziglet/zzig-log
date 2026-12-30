import { CharacterName } from '@/components/illustration/characters';
import { getProjectProfile, HOME_FEATURED_COUNT, HOME_PROJECT_IDS, HomeStory } from '@/constants/portfolio';
import { PortfolioPost } from '@/types/portfolio';
import { formatPeriod } from '@/utils/portfolio';

export interface HomePerson extends HomeStory {
  id: string;
  character: CharacterName;
  worry: string;
  period: string;
  thumbnail: string | null;
}

/** 홈에서 만날 사람들. Notion에서 지운 프로젝트는 빠진다. featuredCount는 스크롤하며 만나는 사람 수다. */
export function getHomePeople(posts: PortfolioPost[]): { people: HomePerson[]; featuredCount: number } {
  const featured = new Set(HOME_PROJECT_IDS.slice(0, HOME_FEATURED_COUNT));

  const people = HOME_PROJECT_IDS.flatMap((id) => {
    const post = posts.find((item) => item.id === id);
    const { character, worry, home } = getProjectProfile(id);
    if (!post || !worry || !home) return [];
    return [{ id, character, worry, ...home, period: formatPeriod(post.startDate, post.endDate), thumbnail: post.thumbnail }];
  });

  return { people, featuredCount: people.filter(({ id }) => featured.has(id)).length };
}

import { Metadata } from 'next';
import BlogSection from '@/components/home/BlogSection';
import EndingSection from '@/components/home/EndingSection';
import HomePhone from '@/components/home/HomePhone';
import HomeStage from '@/components/home/HomeStage';
import InfoSection from '@/components/home/InfoSection';
import { SITE_DESCRIPTION, SITE_NAME } from '@/constants';
import { getBlogPosts } from '@/services/blog.service';
import { getPortfolioPosts } from '@/services/portfolio.service';
import { getHomePeople } from '@/utils/home';
import { createPageMetadata } from '@/utils/metadata';
import { sortPortfolioPosts } from '@/utils/portfolio';

export const revalidate = 60;

export const metadata: Metadata = {
  ...createPageMetadata({ title: SITE_NAME, description: SITE_DESCRIPTION, path: '/' }),
  title: { absolute: SITE_NAME },
};

const RECENT_POST_COUNT = 3;

export default async function HomePage() {
  const [projects, posts] = await Promise.all([getPortfolioPosts(), getBlogPosts()]);
  const people = getHomePeople(projects);

  return (
    <>
      {/* 화면 크기에 따라 하나만 보인다. */}
      <HomeStage people={people} />
      <HomePhone people={people} />
      <InfoSection />
      <BlogSection posts={posts.slice(0, RECENT_POST_COUNT)} />
      <EndingSection post={posts[0]} project={sortPortfolioPosts(projects)[0]} />
    </>
  );
}

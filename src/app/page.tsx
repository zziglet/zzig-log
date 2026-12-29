import { Metadata } from 'next';
import { SITE_DESCRIPTION, SITE_NAME } from '@/constants';
import { createPageMetadata } from '@/utils/metadata';
import PageFrame from '@/components/common/layout/PageFrame';
import IntroSection from '@/components/info/IntroSection';
import AboutMeSection from '@/components/info/AboutMeSection';
import ToBeSection from '@/components/info/ToBeSection';

export const metadata: Metadata = {
  ...createPageMetadata({ title: SITE_NAME, description: SITE_DESCRIPTION, path: '/' }),
  title: { absolute: SITE_NAME },
};

function InfoPage() {
  return (
    <PageFrame>
      <IntroSection />
      <AboutMeSection />
      <ToBeSection />
    </PageFrame>
  );
}

export default InfoPage;

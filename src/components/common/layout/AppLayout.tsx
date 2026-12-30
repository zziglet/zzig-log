'use client';

import { ReactNode } from 'react';
import styled from '@emotion/styled';
import { NavBar } from '@/components/common/layout/NavBar';
import { Footer } from '@/components/common/layout/Footer';
import InkFilter from '@/components/illustration/InkFilter';
import ScrollToTop from '@/components/common/ScrollToTop';

const RootContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  flex-grow: 1;
`;

interface AppLayoutProps {
  children: ReactNode;
}

function AppLayout({ children }: AppLayoutProps) {
  return (
    <RootContainer>
      <ScrollToTop />
      <InkFilter />
      <NavBar />
      <MainContent>{children}</MainContent>
      <Footer />
    </RootContainer>
  );
}

export { AppLayout };

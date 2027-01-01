'use client';

import { ReactNode, useRef, useState } from 'react';
import styled from '@emotion/styled';
import HighlightedText from '@/components/common/HighlightedText';
import Character from '@/components/illustration/Character';
import { ProjectProfile } from '@/constants/portfolio';
import { useScrollFrame } from '@/hooks/useScrollFrame';
import { theme } from '@/styles/theme';

type Mood = 'worry' | 'relief';

const Layout = styled.div`
  ${theme.media.desktop} {
    display: grid;
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 0 clamp(40px, 6vw, 88px);
  }
`;

const Aside = styled.aside`
  display: none;

  ${theme.media.desktop} {
    display: block;
    position: sticky;
    top: 110px;
    align-self: start;
  }
`;

const Says = styled.p`
  display: flex;
  align-items: flex-end;
  min-height: 62px;
  margin: 0 0 10px;
  ${theme.handwriting}
  font-size: 23px;
  line-height: 1.3;
`;

const Floor = styled.div`
  border-bottom: 3px solid ${theme.colors.ink};

  svg {
    width: 200px;
    margin-bottom: -2px;
  }
`;

interface ProjectStoryProps {
  profile: ProjectProfile;
  children: ReactNode;
}

/** 본문을 읽는 동안 옆에 서 있는 사람이 지금 읽는 문단에 맞는 말과 표정을 한다. */
function ProjectStory({ profile, children }: ProjectStoryProps) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [mood, setMood] = useState<Mood>('worry');

  useScrollFrame(() => {
    let current: Mood = 'worry';
    bodyRef.current?.querySelectorAll<HTMLElement>('[data-beat]').forEach((beat) => {
      if (beat.getBoundingClientRect().top < window.innerHeight * 0.55) current = beat.dataset.beat as Mood;
    });
    setMood(current);
  });

  return (
    <Layout>
      <Aside aria-hidden="true">
        <Says>{profile[mood]}</Says>
        <Floor>
          <Character name={profile.character} glad={mood === 'relief'} />
        </Floor>
      </Aside>
      <div ref={bodyRef} style={{ minWidth: 0 }}>
        <HighlightedText>{children}</HighlightedText>
      </div>
    </Layout>
  );
}

export default ProjectStory;

'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';
import Character from '@/components/illustration/Character';
import { ProjectProfile } from '@/constants/portfolio';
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

const Body = styled.div`
  min-width: 0;

  strong {
    font-weight: 700;
    background: linear-gradient(${theme.colors.butter}, ${theme.colors.butter}) 0 78% / 0% 42% no-repeat;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
    transition: background-size 0.8s 0.1s;
  }

  strong[data-read] {
    background-size: 100% 42%;
  }

  @media (prefers-reduced-motion: reduce) {
    strong {
      transition: none;
    }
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

  useEffect(() => {
    let request = 0;

    const update = () => {
      request = 0;
      const body = bodyRef.current;
      if (!body) return;

      let current: Mood = 'worry';
      body.querySelectorAll<HTMLElement>('[data-beat]').forEach((beat) => {
        if (beat.getBoundingClientRect().top < window.innerHeight * 0.55) current = beat.dataset.beat as Mood;
      });
      setMood(current);

      // 형광펜은 읽는 위치까지 내려온 글에만 칠한다.
      const unread = [...body.querySelectorAll<HTMLElement>('strong:not([data-read])')];
      unread.filter((text) => text.getBoundingClientRect().top < window.innerHeight * 0.8).forEach((text) => text.setAttribute('data-read', ''));
    };
    const schedule = () => {
      if (!request) request = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <Layout>
      <Aside aria-hidden="true">
        <Says>{profile[mood]}</Says>
        <Floor>
          <Character name={profile.character} glad={mood === 'relief'} />
        </Floor>
      </Aside>
      <Body ref={bodyRef}>{children}</Body>
    </Layout>
  );
}

export default ProjectStory;

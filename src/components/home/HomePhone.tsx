'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled from '@emotion/styled';
import { InkLink } from '@/components/common/InkButton';
import PageFrame from '@/components/common/layout/PageFrame';
import Character from '@/components/illustration/Character';
import GroundLine from '@/components/illustration/GroundLine';
import LivelyCharacters from '@/components/illustration/LivelyCharacters';
import WalkingCat from '@/components/illustration/WalkingCat';
import { IMAGE_QUALITY } from '@/constants';
import { useHeroState } from '@/hooks/useHeroState';
import { theme } from '@/styles/theme';
import { HomePerson } from '@/utils/home';
import { Careers, Introduction, Mark } from './HomeText';

const Root = styled.div`
  background: linear-gradient(${theme.colors.rule} 1px, transparent 1px) 0 0 / 100% 40px ${theme.colors.paper};

  ${theme.media.notPhone} {
    display: none;
  }
`;

const Sky = styled.section`
  position: relative;
  /* 하늘색 면이 화면 맨 위까지 닿도록 NavBar 뒤로 올린다. */
  margin-top: -${theme.layout.navBarHeight.mobile};
  padding-top: calc(${theme.layout.navBarHeight.mobile} + 10px);
  background-color: ${theme.colors.sky};
`;

const Title = styled.h1`
  margin: 0;
  ${theme.handwriting}
  font-size: clamp(36px, min(11.8vw, 13vh), 64px);
  line-height: 1.14;
`;

const Ground = styled(PageFrame)`
  position: relative;
  height: 146px;
  /* 고양이가 화면 밖으로 나가지 않게 한다. */
  overflow-x: clip;
`;

const Me = styled.div`
  position: absolute;
  bottom: -2px;
  left: -8px;
  width: 152px;
`;

const CatPath = styled.div`
  position: absolute;
  right: 16px;
  bottom: 0;
  left: 132px;
`;

const Pet = styled(WalkingCat)`
  bottom: -2px;
  width: 72px;
`;

const Profile = styled(PageFrame)`
  padding-top: 26px;
`;

const PhoneCareers = styled(Careers)`
  margin-top: 16px;
  padding: 8px 16px;

  li {
    font-size: 14px;
    line-height: 30px;
  }
`;

const Heading = styled.h2`
  margin: 0;
  ${theme.handwriting}
  font-size: 32px;
  line-height: 1.2;
`;

const People = styled.ul`
  display: flex;
  gap: 14px;
  margin: 0;
  padding: 18px ${theme.layout.gutter.mobile} 14px;
  overflow-x: auto;
  list-style: none;
  scroll-snap-type: x mandatory;
  scroll-padding: 0 ${theme.layout.gutter.mobile};
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  ${theme.media.tablet} {
    padding-right: ${theme.layout.gutter.tablet};
    padding-left: ${theme.layout.gutter.tablet};
    scroll-padding: 0 ${theme.layout.gutter.tablet};
  }

  > li {
    display: flex;
    /* 다음 카드가 조금 보여야 옆으로 넘길 수 있다는 것을 안다. */
    flex: 0 0 min(84%, 330px);
    scroll-snap-align: start;
  }
`;

const Card = styled(Link)`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  padding: 16px;
  background-color: ${theme.colors.paper};
  ${theme.inkFrame}

  small {
    font-size: 13px;
    line-height: 1.6;
    color: ${theme.colors.moss};
  }

  b {
    margin-top: 14px;
    font-size: 18px;
    line-height: 1.5;
  }
`;

const Talk = styled.span`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 12px;
`;

const Portrait = styled.span`
  flex: none;
  /* 그림의 양옆 여백만큼 당겨서 카드 안쪽 선에 맞춘다. */
  width: 104px;
  margin: 0 -22px;
`;

const Bubble = styled.span`
  position: relative;
  flex: 1;
  min-width: 0;
  padding: 9px 12px;
  ${theme.handwriting}
  font-size: 20px;
  line-height: 1.25;
  word-break: keep-all;
  text-wrap: balance;
  border: 2px solid ${theme.colors.ink};
  border-radius: 14px;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: -8px;
    width: 12px;
    height: 12px;
    background-color: ${theme.colors.paper};
    border: solid ${theme.colors.ink};
    border-width: 0 0 2px 2px;
    transform: translateY(-50%) rotate(45deg);
  }
`;

const Insight = styled.span`
  ${theme.handwriting}
  font-size: 25px;
  line-height: 1.35;
  word-break: keep-all;
  text-wrap: balance;
`;

const Picture = styled.span`
  position: relative;
  display: block;
  aspect-ratio: 16 / 9;
  margin-top: 12px;
  overflow: hidden;
  background-color: ${theme.colors.background.layer1};
  ${theme.inkFrame}

  img {
    object-fit: cover;
    object-position: 50% 0;
  }
`;

const Summary = styled.span`
  margin-bottom: 6px;
  font-size: 14px;
  line-height: 1.65;
  word-break: keep-all;
`;

/** 휴대폰의 첫 화면. 한 화면에 다 넣지 않고 아래로 이어지며, 사람들은 옆으로 넘겨 만난다. */
function HomePhone({ people }: { people: HomePerson[] }) {
  const skyRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [met, setMet] = useState<ReadonlySet<string>>(new Set());
  const heroState = useHeroState(skyRef, true);

  // 카드가 다 보이면 이야기를 들은 것으로 보고 표정을 푼다.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const ids = entries.filter(({ isIntersecting }) => isIntersecting).map(({ target }) => (target as HTMLElement).dataset.id!);
        if (ids.length) setMet((previous) => new Set([...previous, ...ids]));
      },
      { threshold: 0.75 },
    );
    [...list.children].forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [people]);

  return (
    <Root>
      <Sky ref={skyRef} data-hero={heroState}>
        <PageFrame>
          <Title>
            사람을 먼저 읽고, <br />
            제품을 만듭니다
          </Title>
        </PageFrame>
        <Ground>
          <Me>
            <LivelyCharacters>
              <Character name="me" />
            </LivelyCharacters>
          </Me>
          <CatPath>
            <Pet follow="wander" />
          </CatPath>
        </Ground>
        <GroundLine />
      </Sky>

      <Profile>
        <Introduction />
        <PhoneCareers />
        <InkLink href="#info" style={{ marginTop: 12 }}>
          다른 이력 보기
        </InkLink>
      </Profile>

      <section aria-labelledby="people-heading">
        <PageFrame style={{ paddingTop: 48 }}>
          <Heading id="people-heading">이 사람들을 만났어요</Heading>
        </PageFrame>
        <People ref={listRef}>
          {people.map(({ id, character, worry, who, name, insight: [before, highlight, after], summary, period, thumbnail }) => (
            <li key={id} data-id={id}>
              <Card href={`/portfolio/${id}`} prefetch={false}>
                <Talk>
                  <Portrait>
                    <Character name={character} glad={met.has(id)} />
                  </Portrait>
                  <Bubble>{worry}</Bubble>
                </Talk>
                <small>{who}</small>
                <Insight>
                  {before} <Mark>{highlight}</Mark>
                  {after}
                </Insight>
                <Picture>{thumbnail && <Image src={thumbnail} alt="" fill sizes="330px" quality={IMAGE_QUALITY} />}</Picture>
                <b>{name} →</b>
                <Summary>{summary}</Summary>
                <small>{period}</small>
              </Card>
            </li>
          ))}
        </People>
        <PageFrame>
          <InkLink href="/portfolio">Portfolio 전체 보기</InkLink>
        </PageFrame>
      </section>
    </Root>
  );
}

export default HomePhone;

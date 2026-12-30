'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled from '@emotion/styled';
import Cat from '@/components/illustration/Cat';
import Character from '@/components/illustration/Character';
import { CharacterName } from '@/components/illustration/characters';
import GroundLine from '@/components/illustration/GroundLine';
import Scene from '@/components/illustration/Scene';
import { IMAGE_QUALITY } from '@/constants';
import { CAREERS } from '@/constants/info';
import { useAnimationLoop } from '@/hooks/useAnimationLoop';
import { useHeroState } from '@/hooks/useHeroState';
import { theme } from '@/styles/theme';
import { HomePerson } from '@/utils/home';
import { createStageController, StageController } from './stageController';

/** 발에서 머리 꼭대기까지의 높이가 다른 인물. 말풍선 꼬리가 닿는 자리를 정한다. */
const HEAD_TOPS: Partial<Record<CharacterName, number>> = { shopOwner: 210, jobSeeker: 204 };

/** 아직 읽지 못한 마음 */
const SCRIBBLE =
  'M6,22c10,-14 20,2 3,12c-11,7 -7,-13 5,-12c9,-13 19,2 3,11c-10,6 -6,-12 5,-12c15,-21 30,3 5,18c-16,10 -10,-20 8,-17c10,-14 23,2 5,12c-11,6 -6,-13 7,-13c9,-13 19,2 3,11c-10,6 -6,-12 5,-13c15,-21 30,3 6,18c-16,10 -10,-20 8,-17c14,-20 25,3 4,17c-15,9 -9,-18 6,-18c13,-18 27,3 5,15c-14,8 -8,-17 8,-14c14,-21 25,3 3,18c-16,10 -10,-19 5,-17c13,-19 26,3 5,16c-14,9 -9,-17 7,-17c12,-17 21,3 3,14c-13,8 -8,-15 5,-12c14,-21 28,3 5,18c-16,10 -10,-19 7,-18c15,-21 28,3 5,18c-16,10 -10,-20 7,-16c14,-21 27,3 5,17c-16,9 -9,-19 7,-18c12,-18 25,3 4,15c-14,8 -8,-17 7,-17';

const Walk = styled.section`
  position: relative;
  /* 하늘색 면이 화면 맨 위까지 닿도록 NavBar 뒤로 올린다. */
  margin-top: -${theme.layout.navBarHeight.desktop};
  background-color: ${theme.colors.paper};

  /* 크기를 재기 전에는 사람들이 왼쪽 위에 겹쳐 있으므로 숨긴다. */
  &:not([data-ready]) [data-figure] {
    visibility: hidden;
  }
`;

const View = styled.div`
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100svh;
  overflow: hidden;
  background-color: ${theme.colors.sky};
`;

const Paper = styled.div`
  position: absolute;
  inset: 66% 0 0;
  background: linear-gradient(${theme.colors.rule} 1px, transparent 1px) 0 0 / 100% 40px ${theme.colors.paper};

  > svg {
    top: -6px;
  }

  ${theme.media.mobile} {
    top: 53%;
  }
`;

const SceneBox = styled.div`
  --edge: ${theme.layout.gutter.mobile};
  position: relative;
  max-width: calc(${theme.layout.containerMaxWidth} + 2 * ${theme.layout.gutter.desktop});
  height: 100%;
  margin: 0 auto;

  ${theme.media.tablet} {
    --edge: ${theme.layout.gutter.tablet};
  }

  ${theme.media.desktop} {
    --edge: ${theme.layout.gutter.desktop};
  }

  [data-figure] {
    position: absolute;
    top: 0;
    left: 0;
    transform-origin: 0 0;
    will-change: transform;
  }
`;

const Title = styled.h1`
  position: absolute;
  top: clamp(76px, 10.5vh, 96px);
  left: var(--edge);
  margin: 0;
  ${theme.handwriting}
  font-size: clamp(42px, min(9vw, 10.4vh), 116px);
  line-height: 1.14;

  ${theme.media.mobile} {
    font-size: clamp(40px, min(11.8vw, 10vh), 84px);
  }

  @media (max-height: 519px) {
    top: 72px;
    font-size: 30px;

    br {
      display: none;
    }
  }
`;

const PersonButton = styled.button`
  svg {
    pointer-events: none;
  }
`;

const Board = styled(Link)`
  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 99%;
    height: 24px;
    border-left: 4px solid ${theme.colors.ink};
  }

  &::before {
    left: 12%;
    transform: rotate(7deg);
  }

  &::after {
    right: 12%;
    transform: rotate(-7deg);
  }
`;

const BoardPicture = styled.span`
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: #fff;
  ${theme.inkFrame}

  img {
    object-fit: cover;
    object-position: 50% 0;
  }
`;

const Bubbles = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;

  path {
    fill: ${theme.colors.paper};
    stroke: ${theme.colors.ink};
    stroke-width: 2.6;
    stroke-linejoin: round;
  }
`;

const Say = styled.div`
  white-space: nowrap;
  ${theme.handwriting}
  line-height: 1.2;
  pointer-events: none;

  span {
    display: block;
  }

  svg {
    position: absolute;
    top: -10%;
    left: 0;
    width: 100%;
    height: 120%;
    overflow: visible;
  }

  path {
    fill: none;
    stroke: ${theme.colors.olive};
    stroke-width: 2.4;
    stroke-linecap: round;
    stroke-dasharray: 1;
    vector-effect: non-scaling-stroke;
  }
`;

const Pages = styled.div`
  position: absolute;
  top: calc(66% + 20px);
  right: var(--edge);
  bottom: 0;
  left: var(--edge);

  ${theme.media.mobile} {
    top: calc(53% + 14px);
  }
`;

const Page = styled.article`
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  align-content: start;
  column-gap: clamp(32px, 6vw, 96px);

  &:not(:first-of-type) {
    opacity: 0;
    visibility: hidden;
  }

  ${theme.media.mobile} {
    display: block;
  }

  &[data-intro] {
    @media (max-width: 1000px) and (orientation: portrait) {
      display: block;
    }
  }

  @media (max-height: 519px) {
    [data-part='meta'] {
      height: 30px;
      line-height: 30px;
    }
  }
`;

const Meta = styled.p`
  grid-column: 1 / -1;
  height: 40px;
  margin: 0;
  font-size: 14px;
  line-height: 40px;
  color: ${theme.colors.moss};

  ${theme.media.mobile} {
    padding-right: 110px;
    overflow: hidden;
    font-size: 13px;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
`;

const Mark = styled.span`
  background: linear-gradient(${theme.colors.butter}, ${theme.colors.butter}) 0 72% / var(--mark, 0%) 38% no-repeat;
`;

const Name = styled.h2`
  margin: 0;
  ${theme.handwriting}
  font-size: clamp(42px, 4.2vw, 56px);
  line-height: 1.1;

  @media (max-height: 519px) {
    font-size: 32px;
  }
`;

const Role = styled.p`
  margin: 4px 0 0;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.6;

  ${theme.media.mobile} {
    font-size: 15px;
  }

  @media (max-height: 519px) {
    margin: 0;
    font-size: 15px;
  }
`;

const OneLine = styled.p`
  margin: 4px 0 0;
  font-size: 15px;
  line-height: 1.7;
  color: ${theme.colors.moss};

  span {
    color: ${theme.colors.ink};
  }

  ${theme.media.mobile} {
    font-size: 14px;
  }

  @media (max-height: 519px) {
    margin: 0;
    font-size: 14px;
  }
`;

const Careers = styled.ul`
  container-type: inline-size;
  align-self: start;
  margin: 6px 0 0;
  padding: 14px 24px;
  list-style: none;
  background-color: #e6e8cf;
  border-radius: 16px;

  li {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr) 126px;
    gap: 0 16px;
    font-size: 15px;
    line-height: 34px;
    white-space: nowrap;
  }

  span {
    color: #4f5836;
  }

  span:last-child {
    text-align: right;
  }

  @container (max-width: 425px) {
    li {
      grid-template-columns: minmax(0, 1fr) auto;
    }

    span:not(:last-child) {
      display: none;
    }
  }

  @media (max-width: 1000px) and (orientation: portrait) {
    margin-top: 20px;
  }

  ${theme.media.mobile} {
    margin-top: 14px;
    padding: 8px 16px;

    li {
      font-size: 14px;
      line-height: 30px;
    }
  }

  @media (max-height: 519px) {
    margin-top: 8px;
    padding: 6px 16px;

    li {
      font-size: 14px;
      line-height: 28px;
    }
  }
`;

const Insight = styled.p`
  margin: 0;
  ${theme.handwriting}
  font-size: clamp(25px, 2.7vw, 36px);
  line-height: 40px;

  @media (max-height: 519px) {
    font-size: 22px;
    line-height: 32px;
  }
`;

const Made = styled.div`
  a {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 40px;
    font-size: clamp(18px, 1.6vw, 21px);
    font-weight: 700;
  }

  i {
    font-style: normal;
    font-weight: 400;
    transition: transform 0.3s;
  }

  a:hover i {
    transform: translateX(7px);
  }

  p {
    max-width: 400px;
    margin: 0;
    font-size: 15px;
    line-height: 1.7;
  }

  small {
    display: block;
    margin-top: 8px;
    font-size: 13px;
    color: ${theme.colors.moss};
  }

  ${theme.media.mobile} {
    margin-top: 6px;

    p {
      font-size: 14px;
    }
  }

  @media (max-height: 519px) {
    a {
      min-height: 30px;
    }

    p {
      font-size: 13px;
      line-height: 1.5;
    }

    small {
      margin-top: 2px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    i {
      transition: none;
    }
  }
`;

const shortcutStyles = `
  position: absolute;
  top: -2px;
  right: 0;
  z-index: 2;
  font-family: inherit;
  font-size: 14px;
  line-height: 44px;
  color: ${theme.colors.ink};
  text-decoration: underline;
  text-decoration-color: ${theme.colors.olive};
  text-decoration-thickness: 2px;
  text-underline-offset: 7px;

  ${theme.media.mobile} {
    font-size: 13px;
  }

  @media (max-height: 519px) {
    top: -8px;
  }
`;

const InfoShortcut = styled.a`
  ${shortcutStyles}
`;

const CloseButton = styled.button`
  ${shortcutStyles}
`;

interface HomeStageProps {
  people: HomePerson[];
  /** 앞에서부터 스크롤하며 만나는 사람 수 */
  featuredCount: number;
}

/** 첫 화면. 스크롤하면 핵심 프로젝트의 사람들을 차례로 만나고, 사람을 누르면 바로 그 사람의 이야기로 간다. */
function HomeStage({ people, featuredCount }: HomeStageProps) {
  const walkRef = useRef<HTMLElement>(null);
  const controllerRef = useRef<StageController>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const heroState = useHeroState(walkRef, true);

  const wake = useAnimationLoop((frame) => controllerRef.current?.draw(frame));

  useEffect(() => {
    const walk = walkRef.current;
    if (!walk) return;

    const controller = createStageController(walk, { stops: featuredCount, onPick: setPicked });
    controllerRef.current = controller;

    const update = () => {
      controller.layout();
      wake();
    };
    const observer = new ResizeObserver(update);
    observer.observe(walk);
    // 손글씨 폰트를 받으면 말풍선의 폭이 달라진다.
    document.fonts?.ready.then(update);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      controller.leave();
      wake();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      observer.disconnect();
      document.removeEventListener('keydown', handleKeyDown);
      controllerRef.current = null;
    };
  }, [people, featuredCount, wake]);

  const meet = (index: number) => {
    controllerRef.current?.meet(index);
    wake();
  };

  return (
    <Walk ref={walkRef} data-hero={heroState} style={{ height: `${Math.max(100, 80 + featuredCount * 100)}svh` }}>
      <View data-stage="view">
        <Paper data-stage="paper">
          <GroundLine />
        </Paper>

        <SceneBox data-stage="scene">
          <Title data-stage="title">
            사람을 먼저 읽고, <br />
            제품을 만듭니다
          </Title>

          {people.map(({ id, character }) => (
            <div key={id} data-stage="backdrop" data-figure="">
              <Scene name={character} />
            </div>
          ))}
          {people.map(({ id, character, who, name }, index) => (
            <PersonButton
              key={id}
              type="button"
              data-stage="person"
              data-figure=""
              data-index={index}
              data-head-top={HEAD_TOPS[character]}
              data-cursor="read"
              aria-label={`${who}: ${name} 보기`}
              onClick={() => meet(index)}
            >
              <Character name={character} />
            </PersonButton>
          ))}
          {people.map(({ id, name, thumbnail }) => (
            <Board key={id} href={`/portfolio/${id}`} data-stage="board" data-figure="" aria-label={`${name} 자세히 보기`}>
              <BoardPicture>
                {thumbnail && (
                  <Image src={thumbnail} alt="" fill sizes="(max-width: 767px) 80vw, 640px" quality={IMAGE_QUALITY} loading="eager" fetchPriority="low" />
                )}
              </BoardPicture>
            </Board>
          ))}
          <div data-stage="me" data-figure="">
            <Character name="me" />
          </div>
          <div data-stage="cat" data-figure="" style={{ pointerEvents: 'none' }}>
            <div>
              <Cat />
            </div>
          </div>

          <Bubbles aria-hidden="true">
            {people.map(({ id }) => (
              <path key={id} data-stage="bubble" opacity="0" />
            ))}
            <path data-stage="hint-bubble" opacity="0" />
          </Bubbles>
          {people.map(({ id, worry }) => (
            <Say key={id} data-stage="say" data-figure="">
              <svg aria-hidden="true" viewBox="0 0 300 60" preserveAspectRatio="none">
                <path pathLength="1" d={SCRIBBLE} />
              </svg>
              <span>{worry}</span>
            </Say>
          ))}
          <Say data-stage="hint" data-figure="" style={{ fontSize: 25, letterSpacing: '-0.04em' }}>
            사람을 눌러 보세요
          </Say>

          <Pages data-stage="pages">
            <Page data-stage="page" data-intro="">
              <Meta data-part="meta">안녕하세요.</Meta>
              <div>
                <Name>정지원</Name>
                <Role>Software Engineer</Role>
                <OneLine>
                  고객이 하는 말과 사용자가 <Mark data-mark="">말하지 않는 불편</Mark>까지 읽습니다.
                </OneLine>
              </div>
              <Careers>
                {CAREERS.map(({ company, role, period }) => (
                  <li key={company}>
                    <b>{company}</b>
                    <span>{role}</span>
                    <span>{period}</span>
                  </li>
                ))}
              </Careers>
            </Page>
            {people.map(({ id, name, who, insight: [before, highlight, after], summary, period }) => (
              <Page key={id} data-stage="page">
                <Meta data-part="meta">{who}</Meta>
                <Insight>
                  {before}
                  <br />
                  <Mark data-mark="">{highlight}</Mark>
                  {after}
                </Insight>
                <Made>
                  <Link href={`/portfolio/${id}`}>
                    {name}
                    <i aria-hidden="true">→</i>
                  </Link>
                  <p>{summary}</p>
                  <small>{period}</small>
                </Made>
              </Page>
            ))}
            {picked === null ? (
              <InfoShortcut href="#info">다른 이력 보기</InfoShortcut>
            ) : (
              <CloseButton
                type="button"
                data-stage="close"
                onClick={() => {
                  controllerRef.current?.leave();
                  wake();
                }}
              >
                처음으로
              </CloseButton>
            )}
          </Pages>
        </SceneBox>
      </View>
    </Walk>
  );
}

export default HomeStage;

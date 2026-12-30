'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled from '@emotion/styled';
import Cat from '@/components/illustration/Cat';
import Character from '@/components/illustration/Character';
import { CharacterName } from '@/components/illustration/characters';
import GroundLine from '@/components/illustration/GroundLine';
import { IMAGE_QUALITY } from '@/constants';
import { useAnimationLoop } from '@/hooks/useAnimationLoop';
import { useHeroState } from '@/hooks/useHeroState';
import { theme } from '@/styles/theme';
import { HomePerson } from '@/utils/home';
import { Careers, Introduction, Mark } from './HomeText';
import { createStageController, StageController } from './stageController';

/** 발에서 머리 꼭대기까지의 높이가 다른 인물. 말풍선 꼬리가 닿는 자리를 정한다. */
const HEAD_TOPS: Partial<Record<CharacterName, number>> = { shopOwner: 210, jobSeeker: 204 };

/** 아직 읽지 못한 마음 */
const SCRIBBLE =
  'M6,22c10,-14 20,2 3,12c-11,7 -7,-13 5,-12c9,-13 19,2 3,11c-10,6 -6,-12 5,-12c15,-21 30,3 5,18c-16,10 -10,-20 8,-17c10,-14 23,2 5,12c-11,6 -6,-13 7,-13c9,-13 19,2 3,11c-10,6 -6,-12 5,-13c15,-21 30,3 6,18c-16,10 -10,-20 8,-17c14,-20 25,3 4,17c-15,9 -9,-18 6,-18c13,-18 27,3 5,15c-14,8 -8,-17 8,-14c14,-21 25,3 3,18c-16,10 -10,-19 5,-17c13,-19 26,3 5,16c-14,9 -9,-17 7,-17c12,-17 21,3 3,14c-13,8 -8,-15 5,-12c14,-21 28,3 5,18c-16,10 -10,-19 7,-18c15,-21 28,3 5,18c-16,10 -10,-20 7,-16c14,-21 27,3 5,17c-16,9 -9,-19 7,-18c12,-18 25,3 4,15c-14,8 -8,-17 7,-17';

const Stage = styled.section`
  position: relative;
  height: 100vh;
  height: 100svh;
  /* 하늘색 면이 화면 맨 위까지 닿도록 NavBar 뒤로 올린다. */
  margin-top: -${theme.layout.navBarHeight.desktop};
  overflow: hidden;
  background-color: ${theme.colors.sky};

  /* 크기를 재기 전에는 사람들이 왼쪽 위에 겹쳐 있으므로 숨긴다. */
  &:not([data-ready]) [data-figure] {
    visibility: hidden;
  }

  ${theme.media.phone} {
    display: none;
  }
`;

const Paper = styled.div`
  position: absolute;
  inset: 66% 0 0;
  background: linear-gradient(${theme.colors.rule} 1px, transparent 1px) 0 0 / 100% 40px ${theme.colors.paper};

  > svg {
    top: -6px;
  }
`;

const SceneBox = styled.div`
  --edge: ${theme.layout.gutter.tablet};
  position: relative;
  max-width: calc(${theme.layout.containerMaxWidth} + 2 * ${theme.layout.gutter.desktop});
  height: 100%;
  margin: 0 auto;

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
`;

/* 그림의 양옆 여백이 옆 사람과 겹치므로 몸이 있는 가운데만 누를 수 있게 한다. */
const PersonLink = styled(Link)`
  pointer-events: none;

  &::before {
    content: '';
    position: absolute;
    inset: 0 31% -4%;
    pointer-events: auto;
  }
`;

const Pet = styled.div`
  pointer-events: none;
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

const Hint = styled(Say)`
  font-size: 25px;
  letter-spacing: -0.04em;

  /* 마우스가 없는 태블릿에서는 눌러서 펼친다. */
  [data-for='mouse'] {
    display: none;
  }

  @media (hover: hover) and (pointer: fine) {
    [data-for='mouse'] {
      display: block;
    }

    [data-for='touch'] {
      display: none;
    }
  }
`;

const Pages = styled.div`
  position: absolute;
  top: calc(66% + 20px);
  right: var(--edge);
  bottom: 0;
  left: var(--edge);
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

  @media (max-width: 1000px) and (orientation: portrait) {
    display: block;

    > :last-child {
      margin-top: 20px;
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
`;

const Insight = styled.p`
  margin: 0;
  ${theme.handwriting}
  font-size: clamp(25px, 2.7vw, 36px);
  line-height: 40px;
`;

const Made = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 20px;
  margin-top: 6px;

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
`;

const Picture = styled(Link)`
  position: relative;
  flex: none;
  width: clamp(150px, 17vw, 236px);
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background-color: #fff;
  ${theme.inkFrame}

  img {
    object-fit: cover;
    object-position: 50% 0;
  }
`;

const ProjectLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  font-size: clamp(18px, 1.6vw, 21px);
  font-weight: 700;

  i {
    font-style: normal;
    font-weight: 400;
    transition: transform 0.3s;
  }

  &:hover i {
    transform: translateX(7px);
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
`;

const InfoShortcut = styled.a`
  ${shortcutStyles}
`;

const CloseButton = styled.button`
  ${shortcutStyles}
`;

/** 컴퓨터와 태블릿의 첫 화면. 사람에게 마우스를 올리면 그 자리에서 이야기가 펼쳐지고, 누르면 프로젝트로 간다. */
function HomeStage({ people }: { people: HomePerson[] }) {
  const stageRef = useRef<HTMLElement>(null);
  const controllerRef = useRef<StageController>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const infoRef = useRef<HTMLAnchorElement>(null);
  const isTouchRef = useRef(false);
  const shouldFocusInfoRef = useRef(false);
  const [picked, setPicked] = useState<number | null>(null);
  const heroState = useHeroState(stageRef, true);

  const wake = useAnimationLoop((frame) => controllerRef.current?.draw(frame));

  const meet = (index: number) => {
    controllerRef.current?.meet(index);
    wake();
  };

  const leave = useCallback(() => {
    // 닫기 버튼이 사라지면서 초점을 잃지 않도록 같은 자리의 링크로 옮긴다.
    shouldFocusInfoRef.current = document.activeElement === closeRef.current;
    controllerRef.current?.leave();
    wake();
  }, [wake]);

  useEffect(() => {
    if (picked !== null || !shouldFocusInfoRef.current) return;
    shouldFocusInfoRef.current = false;
    infoRef.current?.focus({ preventScroll: true });
  }, [picked]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const controller = createStageController(stage, setPicked);
    controllerRef.current = controller;

    const update = () => {
      controller.layout();
      wake();
    };
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    // 손글씨 폰트를 받으면 말풍선의 폭이 달라진다.
    document.fonts?.ready.then(update);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') leave();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      observer.disconnect();
      document.removeEventListener('keydown', handleKeyDown);
      controllerRef.current = null;
    };
  }, [people, wake, leave]);

  return (
    <Stage ref={stageRef} data-hero={heroState}>
      <Paper data-stage="paper">
        <GroundLine />
      </Paper>

      <SceneBox data-stage="scene">
        <Title data-stage="title">
          사람을 먼저 읽고, <br />
          제품을 만듭니다
        </Title>

        {people.map(({ id, character, who, name }, index) => (
          <PersonLink
            key={id}
            href={`/portfolio/${id}`}
            prefetch={false}
            data-stage="person"
            data-figure=""
            data-head-top={HEAD_TOPS[character]}
            data-cursor="read"
            aria-label={`${who}: ${name} 보기`}
            onPointerDown={(event) => {
              isTouchRef.current = event.pointerType === 'touch';
            }}
            onFocus={(event) => {
              // 키보드로 옮겨 다닐 때는 마우스를 올린 것처럼 펼친다.
              if (event.currentTarget.matches(':focus-visible')) meet(index);
            }}
            onClick={(event) => {
              // 손가락으로는 올릴 수 없으므로 처음 누르면 펼치고, 한 번 더 누르면 프로젝트로 간다.
              if (!isTouchRef.current || picked === index) return;
              event.preventDefault();
              meet(index);
            }}
          >
            <Character name={character} />
          </PersonLink>
        ))}
        <div data-stage="me" data-figure="">
          <Character name="me" />
        </div>
        <Pet data-stage="cat" data-figure="">
          <div>
            <Cat />
          </div>
        </Pet>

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
        <Hint data-stage="hint" data-figure="">
          <span data-for="mouse">마우스를 올려 보세요</span>
          <span data-for="touch">사람을 눌러 보세요</span>
        </Hint>

        <Pages data-stage="pages">
          <Page data-stage="page">
            <Meta>안녕하세요.</Meta>
            <Introduction />
            <Careers />
          </Page>
          {people.map(({ id, name, who, insight: [before, highlight, after], summary, period, thumbnail }) => (
            <Page key={id} data-stage="page">
              <Meta>{who}</Meta>
              <Insight>
                {before}
                <br />
                <Mark data-mark="">{highlight}</Mark>
                {after}
              </Insight>
              <Made>
                {thumbnail && (
                  <Picture href={`/portfolio/${id}`} prefetch={false} tabIndex={-1} aria-hidden="true">
                    <Image src={thumbnail} alt="" fill sizes="260px" quality={IMAGE_QUALITY} />
                  </Picture>
                )}
                <div>
                  <ProjectLink href={`/portfolio/${id}`} prefetch={false}>
                    {name}
                    <i aria-hidden="true">→</i>
                  </ProjectLink>
                  <p>{summary}</p>
                  <small>{period}</small>
                </div>
              </Made>
            </Page>
          ))}
          {picked === null ? (
            <InfoShortcut ref={infoRef} href="#info">
              다른 이력 보기
            </InfoShortcut>
          ) : (
            <CloseButton ref={closeRef} type="button" onClick={leave}>
              소개로 돌아가기
            </CloseButton>
          )}
        </Pages>
      </SceneBox>
    </Stage>
  );
}

export default HomeStage;

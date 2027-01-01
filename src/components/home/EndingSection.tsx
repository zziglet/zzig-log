'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { InkAnchor, InkButtonGroup, InkLink } from '@/components/common/InkButton';
import PageFrame from '@/components/common/layout/PageFrame';
import Character from '@/components/illustration/Character';
import { CharacterName } from '@/components/illustration/characters';
import GroundLine from '@/components/illustration/GroundLine';
import LivelyCharacters from '@/components/illustration/LivelyCharacters';
import { IMAGE_QUALITY } from '@/constants';
import { EMAIL, GITHUB_URL } from '@/constants/info';
import { useHeroState } from '@/hooks/useHeroState';
import { BlogPost } from '@/types/blog';
import { PortfolioPost } from '@/types/portfolio';
import { stripCategoryPrefix } from '@/utils/blog';
import { splitTitle } from '@/utils/portfolio';
import { theme } from '@/styles/theme';

const CROWD: CharacterName[] = ['jobSeeker', 'shopOwner', 'student', 'me', 'clubLead', 'reader', 'neighbor', 'boothStaff'];

const Section = styled.section`
  position: relative;
  min-height: 100vh;
  padding: clamp(96px, 13vh, 120px) 0 clamp(230px, 27vw, 350px);
  /* 바닥선이 아래로 조금 나가므로 양옆만 자른다. */
  overflow-x: clip;
  background-color: ${theme.colors.sky};
`;

const Inner = styled(PageFrame)`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 34px clamp(40px, 7vw, 100px);
`;

const Message = styled.div`
  flex: 1 1 320px;
  min-width: 0;

  h2 {
    margin: 0;
    ${theme.handwriting}
    font-size: clamp(38px, 5vw, 68px);
    line-height: 1.12;
  }

  p {
    max-width: 360px;
    margin: 18px 0 20px;
    font-size: 16px;
    line-height: 1.75;
  }
`;

const Sheet = styled.div`
  flex: 1.25 1 340px;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px clamp(16px, 2.2vw, 30px);
  padding: 22px clamp(18px, 2.2vw, 30px);
  background-color: ${theme.colors.paper};
  ${theme.inkFrame}

  > div {
    grid-column: 1 / -1;
  }
`;

const CardLink = styled(Link)`
  b {
    font-size: 16px;
    line-height: 1.5;
    background: linear-gradient(${theme.colors.butter}, ${theme.colors.butter}) 0 84% / 0% 36% no-repeat;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
    transition: background-size 0.5s;
  }

  &:hover b,
  &:focus-visible b {
    background-size: 100% 36%;
  }

  small {
    display: block;
    font-size: 13px;
    line-height: 1.6;
    color: ${theme.colors.moss};
  }

  @media (prefers-reduced-motion: reduce) {
    b {
      transition: none;
    }
  }
`;

const CardLabel = styled.span`
  ${theme.handwriting}
  font-size: 25px;
  line-height: 1.2;
`;

const CardPicture = styled.span`
  position: relative;
  display: block;
  aspect-ratio: 16 / 9;
  margin: 10px 0;
  overflow: hidden;
  background-color: ${theme.colors.background.layer1};
  ${theme.inkFrame}

  img {
    object-fit: cover;
    object-position: 50% 0;
  }
`;

/** 한 사람이 차지하는 폭 12.14%(25% - 12.86%)에 사람 수를 곱한 만큼 가면 처음과 같은 모습이 된다. */
const PASS_BY = keyframes`
  to {
    transform: translateX(${-12.14 * CROWD.length}%);
  }
`;

const Crowd = styled.div`
  position: absolute;
  bottom: -2px;
  left: 50%;
  display: flex;
  width: 100%;
  max-width: 1200px;
  transform: translateX(-50%);

  > * {
    /* 인물 그림의 양옆 여백이 겹치게 세운다. */
    flex: 0 0 25%;
    margin-right: -12.86%;
  }

  > :first-of-type {
    margin-left: -4.5%;
  }

  > [data-copy] {
    display: none;
  }

  /* 좁은 화면에서는 다 서지 못하므로 줄지어 지나간다. */
  ${theme.media.mobile} {
    @media (prefers-reduced-motion: no-preference) {
      left: 0;
      width: max(130%, 760px);
      transform: none;
      animation: ${PASS_BY} 32s linear infinite;
      will-change: transform;

      /* 첫 사람을 화면 밖에 세워야 처음으로 돌아갈 때 이어져 보인다. */
      > :first-of-type {
        margin-left: -20%;
      }

      > [data-copy] {
        display: block;
      }
    }
  }
`;

interface CardProps {
  href: string;
  label: string;
  title: string;
  description: string;
  thumbnail: string | null;
}

function Card({ href, label, title, description, thumbnail }: CardProps) {
  return (
    <CardLink href={href}>
      <CardLabel>{label}</CardLabel>
      <CardPicture>{thumbnail && <Image src={thumbnail} alt="" fill sizes="(max-width: 767px) 60vw, 400px" quality={IMAGE_QUALITY} />}</CardPicture>
      <b>{title}</b>
      <small>{description}</small>
    </CardLink>
  );
}

interface EndingSectionProps {
  post?: BlogPost;
  project?: PortfolioPost;
}

function EndingSection({ post, project }: EndingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const heroState = useHeroState(sectionRef, false);

  return (
    <Section ref={sectionRef} data-hero={heroState}>
      <Inner>
        <Message>
          <h2>
            만들고 나서도
            <br />
            계속 듣습니다
          </h2>
          <p>사용자와 운영자의 이야기에서 문제를 찾고, 구현부터 출시와 운영까지 이어 가는 개발자입니다.</p>
          <InkButtonGroup>
            <InkAnchor href={`mailto:${EMAIL}`}>{EMAIL}</InkAnchor>
            <InkAnchor href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub
            </InkAnchor>
          </InkButtonGroup>
        </Message>

        <Sheet>
          {post && (
            <Card
              href={`/blog/${post.id}`}
              label="최신 글"
              title={stripCategoryPrefix(post.title)}
              description={`${post.category}, ${post.date}`}
              thumbnail={post.thumbnail}
            />
          )}
          {project && (
            <Card
              href={`/portfolio/${project.id}`}
              label={project.endDate ? '최근에 만든 것' : '지금 만드는 것'}
              title={splitTitle(project.title).name}
              description={project.description}
              thumbnail={project.thumbnail}
            />
          )}
          <InkButtonGroup>
            <InkLink href="/blog">블로그 읽기</InkLink>
            <InkLink href="/portfolio">포트폴리오 자세히 보기</InkLink>
          </InkButtonGroup>
        </Sheet>
      </Inner>

      <LivelyCharacters>
        <Crowd>
          {CROWD.map((name) => (
            <div key={name}>
              <Character name={name} glad />
            </div>
          ))}
          {CROWD.map((name) => (
            <div key={name} data-copy="">
              <Character name={name} glad />
            </div>
          ))}
        </Crowd>
      </LivelyCharacters>
      <GroundLine />
    </Section>
  );
}

export default EndingSection;

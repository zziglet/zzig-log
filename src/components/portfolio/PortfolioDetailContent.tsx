'use client';

import Image from 'next/image';
import Link from 'next/link';
import styled from '@emotion/styled';
import PageFrame from '@/components/common/layout/PageFrame';
import PageHero from '@/components/common/layout/PageHero';
import Character from '@/components/illustration/Character';
import GroundLine from '@/components/illustration/GroundLine';
import Scene from '@/components/illustration/Scene';
import WalkingCat from '@/components/illustration/WalkingCat';
import PortfolioMarkdownContent from '@/components/portfolio/PortfolioMarkdownContent';
import ProjectStory from '@/components/portfolio/ProjectStory';
import { getProjectProfile } from '@/constants/portfolio';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { PortfolioDetail } from '@/types/portfolio';
import { formatPeriod, splitPortfolioContent, splitTitle } from '@/utils/portfolio';
import { theme } from '@/styles/theme';

const lineLink = `
  display: inline-block;
  font-size: 15px;
  line-height: 42px;
  color: ${theme.colors.ink};
  border-bottom: 2px solid ${theme.colors.olive};
`;

const LineLink = styled(Link)`
  ${lineLink}
`;

const LineAnchor = styled.a`
  ${lineLink}
`;

const LineButton = styled.button`
  ${lineLink}
  font-family: inherit;
`;

const HeroInner = styled(PageFrame)`
  position: relative;
  z-index: 1;
  min-height: clamp(328px, calc(64vh - 72px), 468px);
  padding-top: 16px;
  /* 좁은 화면에서는 글 아래에 그림이 설 자리를 비워 둔다. */
  padding-bottom: 180px;

  ${theme.media.desktop} {
    padding-bottom: 40px;
  }
`;

const Title = styled.h1`
  max-width: 560px;
  margin: 18px 0 0;
  ${theme.handwriting}
  font-size: clamp(42px, 6.4vw, 86px);
  line-height: 1.12;

  &[data-long='true'] {
    font-size: clamp(36px, 4.6vw, 60px);
  }
`;

const Description = styled.p`
  max-width: 330px;
  margin: 10px 0 0;
  font-size: 17px;
  line-height: 1.7;
`;

const Stage = styled.div`
  position: absolute;
  right: clamp(-70px, 8vw, 150px);
  bottom: -3px;
  width: clamp(330px, 46vw, 560px);
  aspect-ratio: 520 / 219;
`;

const SceneArt = styled(Scene)`
  position: absolute;
  inset: 0;
`;

const StageCharacter = styled.div`
  position: absolute;
  left: 6%;
  bottom: 0;
  width: 48%;
`;

const Overview = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: 32px clamp(40px, 6vw, 88px);
  margin-bottom: 64px;
`;

const Facts = styled.dl`
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  gap: 8px 16px;
  margin: 0;
  font-size: 15px;
  line-height: 1.7;

  dt {
    color: ${theme.colors.moss};
  }

  dd {
    margin: 0;
  }

  dd span {
    display: block;
    color: ${theme.colors.moss};
  }
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 26px;
  margin-top: 16px;
`;

const Cover = styled(Image)`
  width: 100%;
  height: auto;
  margin-bottom: 24px;
  background-color: #fff;
  border: 2.5px solid ${theme.colors.ink};
  border-radius: 9px 12px 8px 13px / 12px 8px 13px 9px;
`;

const Story = styled.div`
  margin-top: 72px;
`;

const NextSection = styled.section`
  position: relative;
  background-color: ${theme.colors.sky};
`;

const NextLink = styled(Link)`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  min-height: 270px;
  color: ${theme.colors.ink};

  &:hover svg [data-mood='glad'],
  &:focus-visible svg [data-mood='glad'] {
    opacity: 1;
  }

  &:hover svg [data-mood='default'],
  &:focus-visible svg [data-mood='default'] {
    opacity: 0;
  }
`;

const NextText = styled.span`
  align-self: center;

  small {
    display: block;
    font-size: 14px;
    color: #4c5433;
  }

  q {
    display: block;
    quotes: none;
    ${theme.handwriting}
    font-size: clamp(28px, 3.6vw, 46px);
    line-height: 1.3;
  }

  b {
    font-size: 17px;
    line-height: 2;
  }
`;

const NextCharacter = styled.span`
  flex: 0 0 clamp(120px, 17vw, 210px);
`;

/** 읽은 만큼 걸어가는 고양이가 서는 줄. 본문이 끝나면 다음 이야기의 윗선이 된다. */
const ReadingTrack = styled.div`
  position: sticky;
  bottom: 0;
  z-index: 5;
  height: 46px;
  margin-top: -46px;
  overflow: hidden;
  background: linear-gradient(transparent, ${theme.colors.paper} 48%);
  pointer-events: none;

  &::after {
    content: '';
    position: absolute;
    inset: auto 0 0;
    border-top: 3px solid ${theme.colors.ink};
  }
`;

const ReadingCat = styled(WalkingCat)`
  bottom: 1px;
  width: 58px;
`;

interface PortfolioDetailContentProps {
  post: PortfolioDetail;
  /** 목록에서 다음에 있는 프로젝트 */
  next?: { id: string; title: string } | null;
}

function PortfolioDetailContent({ post, next }: PortfolioDetailContentProps) {
  const { id, title, description, thumbnail, startDate, endDate, tags, category, content, webUrl, githubUrl } = post;
  const { name, award } = splitTitle(title);
  const { summary, facts, images, body } = splitPortfolioContent(content);
  const profile = getProjectProfile(id);
  const nextProfile = next && getProjectProfile(next.id);
  const { copy, ToastUI } = useCopyToClipboard('포트폴리오 링크가 복사되었습니다!');

  const role = facts.find(({ label }) => label === '역할') ?? { label: '역할', value: category, notes: [] };
  const otherFacts = facts.filter(({ label }) => label !== '역할');
  const hasStack = otherFacts.some(({ label }) => label === '기술');
  const allFacts = [
    role,
    { label: '기간', value: formatPeriod(startDate, endDate, 'day'), notes: [] },
    ...(award ? [{ label: '수상', value: award, notes: [] }] : []),
    ...otherFacts,
    ...(!hasStack && tags.length > 0 ? [{ label: '기술', value: tags.join(', '), notes: [] }] : []),
  ];

  return (
    <>
      <PageHero>
        <HeroInner>
          <LineLink href="/portfolio">Portfolio 목록</LineLink>
          <Title data-long={name.length > 11}>{name}</Title>
          <Description>{description}</Description>
        </HeroInner>
        <Stage>
          <SceneArt name={profile.character} />
          <StageCharacter>
            <Character name={profile.character} />
          </StageCharacter>
        </Stage>
      </PageHero>

      <article>
        <PageFrame style={{ paddingTop: 64, paddingBottom: 110 }}>
          <Overview>
            {summary && <PortfolioMarkdownContent content={summary} />}
            <div>
              <Facts>
                {allFacts.map(({ label, value, notes }) => (
                  <div key={label} style={{ display: 'contents' }}>
                    <dt>{label}</dt>
                    <dd>
                      {value}
                      {notes.map((note) => (
                        <span key={note}>{note}</span>
                      ))}
                    </dd>
                  </div>
                ))}
              </Facts>
              <Links>
                {webUrl && (
                  <LineAnchor href={webUrl} target="_blank" rel="noopener noreferrer">
                    서비스 보기
                  </LineAnchor>
                )}
                {githubUrl && (
                  <LineAnchor href={githubUrl} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </LineAnchor>
                )}
                <LineButton type="button" onClick={() => copy(`${window.location.origin}/portfolio/${id}`)}>
                  링크 복사
                </LineButton>
              </Links>
            </div>
          </Overview>

          {thumbnail && <Cover src={thumbnail} alt={`${name} 대표 이미지`} width={1200} height={675} unoptimized preload />}
          {images && <PortfolioMarkdownContent content={images} />}

          {body && (
            <Story>
              <ProjectStory profile={profile}>
                <PortfolioMarkdownContent content={body} />
              </ProjectStory>
            </Story>
          )}
        </PageFrame>
        <ReadingTrack aria-hidden="true">
          <ReadingCat follow="scroll" />
        </ReadingTrack>
      </article>

      {next && nextProfile && (
        <NextSection>
          <PageFrame>
            <NextLink href={`/portfolio/${next.id}`}>
              <NextText>
                <small>다음 이야기</small>
                {nextProfile.worry && <q>{nextProfile.worry}</q>}
                <b>{splitTitle(next.title).name}</b>
              </NextText>
              <NextCharacter>
                <Character name={nextProfile.character} />
              </NextCharacter>
            </NextLink>
          </PageFrame>
          <GroundLine />
        </NextSection>
      )}
      {ToastUI}
    </>
  );
}

export default PortfolioDetailContent;

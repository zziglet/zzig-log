'use client';

import Image from 'next/image';
import styled from '@emotion/styled';
import { InkAnchor, InkButton, InkButtonGroup, InkLink } from '@/components/common/InkButton';
import NextStory from '@/components/common/layout/NextStory';
import PageFrame from '@/components/common/layout/PageFrame';
import PageHero from '@/components/common/layout/PageHero';
import GroundLine from '@/components/illustration/GroundLine';
import Character from '@/components/illustration/Character';
import Scene from '@/components/illustration/Scene';
import PortfolioMarkdownContent from '@/components/portfolio/PortfolioMarkdownContent';
import ProjectStory from '@/components/portfolio/ProjectStory';
import { getProjectProfile } from '@/constants/portfolio';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { PortfolioDetail } from '@/types/portfolio';
import { formatPeriod, splitPortfolioContent, splitTitle } from '@/utils/portfolio';
import { theme } from '@/styles/theme';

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

const Links = styled(InkButtonGroup)`
  margin-top: 20px;
`;

const Cover = styled(Image)`
  width: 100%;
  height: auto;
  margin-bottom: 24px;
  background-color: #fff;
  ${theme.inkFrame}
`;

const Story = styled.div`
  margin-top: 72px;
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
          <InkLink href="/portfolio">Portfolio 목록</InkLink>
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

      <article style={{ position: 'relative', zIndex: 1 }}>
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
                  <InkAnchor data-primary="" href={webUrl} target="_blank" rel="noopener noreferrer">
                    서비스 보기
                  </InkAnchor>
                )}
                {githubUrl && (
                  <InkAnchor href={githubUrl} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </InkAnchor>
                )}
                <InkButton type="button" onClick={() => copy(`${window.location.origin}/portfolio/${id}`)}>
                  링크 복사
                </InkButton>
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
        <GroundLine />
      </article>

      {next && nextProfile && (
        <NextStory
          href={`/portfolio/${next.id}`}
          label="다음 이야기"
          headline={nextProfile.worry}
          name={splitTitle(next.title).name}
          character={nextProfile.character}
        />
      )}
      {ToastUI}
    </>
  );
}

export default PortfolioDetailContent;

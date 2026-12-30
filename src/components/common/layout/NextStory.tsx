'use client';

import Link from 'next/link';
import styled from '@emotion/styled';
import Character from '@/components/illustration/Character';
import { CharacterName } from '@/components/illustration/characters';
import GroundLine from '@/components/illustration/GroundLine';
import { theme } from '@/styles/theme';
import PageFrame from './PageFrame';

const Section = styled.section`
  position: relative;
  background-color: ${theme.colors.sky};
`;

const StoryLink = styled(Link)`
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

const Text = styled.span`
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

const Figure = styled.span`
  flex: 0 0 clamp(120px, 17vw, 210px);
`;

interface NextStoryProps {
  href: string;
  label: string;
  /** 손글씨로 크게 보여 줄 글 */
  headline?: string;
  /** 그 아래의 이름 */
  name?: string;
  character: CharacterName;
}

/** 글이 끝난 자리에서 다음 글로 이어 주는 면 */
function NextStory({ href, label, headline, name, character }: NextStoryProps) {
  return (
    <Section>
      <PageFrame>
        <StoryLink href={href}>
          <Text>
            <small>{label}</small>
            {headline && <q>{headline}</q>}
            {name && <b>{name}</b>}
          </Text>
          <Figure>
            <Character name={character} />
          </Figure>
        </StoryLink>
      </PageFrame>
      <GroundLine />
    </Section>
  );
}

export default NextStory;

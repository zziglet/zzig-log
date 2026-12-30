'use client';

import Image from 'next/image';
import Link from 'next/link';
import styled from '@emotion/styled';
import Character from '@/components/illustration/Character';
import { IMAGE_QUALITY } from '@/constants';
import { getProjectProfile } from '@/constants/portfolio';
import { PortfolioPost } from '@/types/portfolio';
import { formatPeriod, splitTitle } from '@/utils/portfolio';
import { theme } from '@/styles/theme';
import type { PortfolioView } from './PortfolioContent';

const Picture = styled.span`
  display: block;
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background-color: ${theme.colors.background.layer1};
  border: 2.5px solid ${theme.colors.ink};
  border-radius: 9px 12px 8px 13px / 12px 8px 13px 9px;

  img {
    object-fit: cover;
    object-position: 50% 0;
  }
`;

const Body = styled.span`
  display: block;
  min-width: 0;
`;

const Worry = styled.span`
  ${theme.handwriting}
  font-size: 22px;
  line-height: 1.4;
  color: ${theme.colors.moss};
  background: linear-gradient(${theme.colors.butter}, ${theme.colors.butter}) 0 80% / 0% 36% no-repeat;
  transition: background-size 0.5s;
`;

const Title = styled.h2`
  margin: 6px 0 0;
  font-size: clamp(20px, 2vw, 26px);
  font-weight: 700;
  line-height: 1.4;
`;

const Description = styled.p`
  margin: 6px 0 0;
  font-size: 15px;
  line-height: 1.7;
`;

const Meta = styled.span`
  display: flex;
  flex-wrap: wrap;
  gap: 2px 22px;
  padding-top: 14px;
  font-size: 14px;
  line-height: 1.7;
  color: ${theme.colors.moss};
`;

const Figure = styled.span`
  display: block;
  align-self: end;
  width: 132px;
  transition: transform 0.35s cubic-bezier(0.3, 1.6, 0.5, 1);
`;

const Row = styled(Link)`
  position: relative;
  display: grid;
  align-items: center;
  color: ${theme.colors.ink};

  &:hover [data-part='worry'],
  &:focus-visible [data-part='worry'] {
    background-size: 100% 36%;
    color: ${theme.colors.ink};
  }

  /* 이야기를 읽어 주면 표정이 풀린다. */
  &:hover svg [data-mood='glad'],
  &:focus-visible svg [data-mood='glad'] {
    opacity: 1;
  }

  &:hover svg [data-mood='default'],
  &:focus-visible svg [data-mood='default'] {
    opacity: 0;
  }

  &:hover [data-part='figure'] {
    transform: translateY(-7px);
  }

  &[data-view='list'] {
    grid-template-columns: minmax(0, 400px) minmax(0, 1fr) 132px;
    gap: 0 40px;
    padding: 34px 0;
    border-bottom: 2px solid ${theme.colors.border.medium};
  }

  &[data-view='gallery'] {
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    padding: 30px 0 18px;

    [data-part='body'] {
      padding-top: 14px;
    }

    [data-part='meta'] {
      padding-top: 8px;
    }
  }

  ${theme.media.tablet} {
    &[data-view='list'] {
      grid-template-columns: minmax(0, 300px) minmax(0, 1fr) 100px;
      gap: 0 28px;
    }

    [data-part='figure'] {
      width: 100px;
    }
  }

  ${theme.media.mobile} {
    &[data-view='list'] {
      grid-template-columns: minmax(0, 148fr) minmax(0, 200fr);
      gap: 0 16px;
      align-items: start;
      padding: 26px 0;

      [data-part='worry'] {
        font-size: 19px;
      }

      [data-part='title'] {
        font-size: 18px;
      }

      [data-part='description'] {
        font-size: 14px;
      }

      [data-part='meta'] {
        flex-direction: column;
        gap: 0;
        min-height: 52px;
        padding: 8px 58px 0 0;
        font-size: 13px;
      }

      [data-part='figure'] {
        position: absolute;
        right: -6px;
        bottom: 24px;
        width: 62px;
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    [data-part='worry'],
    [data-part='figure'] {
      transition: none;
    }

    &:hover [data-part='figure'] {
      transform: none;
    }
  }
`;

// 가로로 긴 사진은 양옆이 잘리므로 칸보다 큰 이미지를 받아야 흐려지지 않는다.
const IMAGE_SIZES = {
  list: '(max-width: 767px) 70vw, 700px',
  gallery: '(max-width: 767px) 170vw, 680px',
};

interface PortfolioItemProps {
  post: PortfolioPost;
  view: PortfolioView;
  /** 첫 화면에 보이는 사진은 먼저 불러온다. */
  priority?: boolean;
}

function PortfolioItem({ post, view, priority = false }: PortfolioItemProps) {
  const { id, title, description, thumbnail, startDate, endDate, category } = post;
  const { name, award } = splitTitle(title);
  const { character, worry } = getProjectProfile(id);

  return (
    <Row href={`/portfolio/${id}`} data-view={view}>
      <Picture>{thumbnail && <Image src={thumbnail} alt="" fill sizes={IMAGE_SIZES[view]} quality={IMAGE_QUALITY} preload={priority} />}</Picture>
      <Body data-part="body">
        {worry && <Worry data-part="worry">{worry}</Worry>}
        <Title data-part="title">{name}</Title>
        <Description data-part="description">{description}</Description>
        <Meta data-part="meta">
          <span>{category}</span>
          <span>{formatPeriod(startDate, endDate)}</span>
          {award && <span>{award}</span>}
        </Meta>
      </Body>
      {view === 'list' && (
        <Figure data-part="figure">
          <Character name={character} />
        </Figure>
      )}
    </Row>
  );
}

export default PortfolioItem;

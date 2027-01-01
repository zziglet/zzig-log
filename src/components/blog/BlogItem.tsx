'use client';

import Image from 'next/image';
import Link from 'next/link';
import styled from '@emotion/styled';
import { IMAGE_QUALITY } from '@/constants';
import { BlogPost } from '@/types/blog';
import { splitDate, stripCategoryPrefix } from '@/utils/blog';
import { theme } from '@/styles/theme';

const Row = styled(Link)`
  display: grid;
  gap: 14px;
  padding: 30px 0;
  color: ${theme.colors.ink};
  border-bottom: 2px solid ${theme.colors.border.medium};

  &:hover [data-part='title'],
  &:focus-visible [data-part='title'] {
    background-size: 100% 36%;
  }

  ${theme.media.tablet} {
    grid-template-columns: 104px minmax(0, 1fr) 220px;
    gap: 0 28px;
    align-items: center;
  }

  ${theme.media.desktop} {
    grid-template-columns: 130px minmax(0, 1fr) 260px;
    gap: 0 36px;
    align-items: center;
    padding: 34px 0;
  }
`;

const DateText = styled.time`
  ${theme.handwriting}
  font-size: 24px;
  line-height: 1.1;

  span {
    margin-left: 10px;
    font-family: var(--font-suit), sans-serif;
    font-size: 14px;
    font-weight: 400;
    letter-spacing: 0;
    color: ${theme.colors.moss};
  }

  ${theme.media.tablet} {
    font-size: 32px;
  }

  ${theme.media.desktop} {
    font-size: 38px;
  }

  @media (min-width: 768px) {
    span {
      display: block;
      margin: 4px 0 0;
    }
  }
`;

const Heading = styled.h2`
  margin: 0;
  font-size: clamp(19px, 1.9vw, 25px);
  font-weight: 700;
  line-height: 1.5;
`;

const TitleText = styled.span`
  background: linear-gradient(${theme.colors.butter}, ${theme.colors.butter}) 0 84% / 0% 36% no-repeat;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
  transition: background-size 0.5s;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Meta = styled.p`
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.7;
  color: ${theme.colors.moss};
`;

const Picture = styled.span`
  position: relative;
  display: block;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background-color: ${theme.colors.background.layer1};
  ${theme.inkFrame}

  img {
    object-fit: cover;
  }

  ${theme.media.mobile} {
    order: -1;
  }
`;

interface BlogItemProps {
  post: BlogPost;
  /** 첫 화면에 보이는 사진은 먼저 불러온다. */
  priority?: boolean;
}

function BlogItem({ post, priority = false }: BlogItemProps) {
  const { id, title, subtitle, thumbnail, date, category } = post;
  const { day, year } = splitDate(date);

  return (
    <Row href={`/blog/${id}`}>
      <DateText dateTime={date.replaceAll('.', '-')}>
        {day}
        <span>{year}</span>
      </DateText>
      <div>
        <Heading>
          <TitleText data-part="title">{stripCategoryPrefix(title)}</TitleText>
        </Heading>
        <Meta>{[category, subtitle].filter(Boolean).join(', ')}</Meta>
      </div>
      {thumbnail && (
        <Picture>
          <Image src={thumbnail} alt="" fill sizes="(max-width: 767px) 100vw, 420px" quality={IMAGE_QUALITY} preload={priority} />
        </Picture>
      )}
    </Row>
  );
}

export default BlogItem;

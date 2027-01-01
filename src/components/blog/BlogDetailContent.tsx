'use client';

import { ReactNode } from 'react';
import Image from 'next/image';
import styled from '@emotion/styled';
import GiscusComments from '@/components/comments/GiscusComments';
import { InkButton, InkLink } from '@/components/common/InkButton';
import NextStory from '@/components/common/layout/NextStory';
import PageFrame from '@/components/common/layout/PageFrame';
import PageHero from '@/components/common/layout/PageHero';
import GroundLine from '@/components/illustration/GroundLine';
import Character from '@/components/illustration/Character';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { BlogPost } from '@/types/blog';
import { stripCategoryPrefix } from '@/utils/blog';
import { theme } from '@/styles/theme';

const HeroInner = styled(PageFrame)`
  position: relative;
  z-index: 1;
  min-height: clamp(258px, calc(52vh - 72px), 368px);
  padding-top: 16px;
  /* 좁은 화면에서는 글 아래에 그림이 설 자리를 비워 둔다. */
  padding-bottom: 150px;

  ${theme.media.desktop} {
    padding-bottom: 40px;
  }
`;

const Title = styled.h1`
  max-width: 760px;
  margin: 18px 0 0;
  ${theme.handwriting}
  font-size: clamp(36px, 4.7vw, 62px);
  line-height: 1.18;
`;

const Meta = styled.p`
  margin: 14px 0 0;
  font-size: 14px;
  line-height: 1.7;
  color: #4c5433;
`;

const Me = styled.div`
  position: absolute;
  right: clamp(0px, 7vw, 120px);
  bottom: -3px;
  width: clamp(130px, 20vw, 236px);
`;

const Cover = styled(Image)`
  width: 100%;
  height: auto;
  max-height: 560px;
  margin-bottom: 64px;
  object-fit: cover;
  background-color: #fff;
  ${theme.inkFrame}
`;

const ArticleEnd = styled.div`
  margin-top: 72px;
  padding-top: 24px;
  border-top: 2px solid ${theme.colors.border.light};
`;

interface BlogDetailContentProps {
  post: BlogPost;
  /** 목록에서 다음에 있는 글 */
  next?: { id: string; title: string } | null;
  children: ReactNode;
}

function BlogDetailContent({ post, next, children }: BlogDetailContentProps) {
  const { id, title, subtitle, thumbnail, date, tags, category } = post;
  const { copy, ToastUI } = useCopyToClipboard('게시글 링크가 복사되었습니다!');

  return (
    <>
      <PageHero>
        <HeroInner>
          <InkLink href="/blog">Blog 목록</InkLink>
          <Title>{stripCategoryPrefix(title)}</Title>
          <Meta>
            {category}, {date}
            {subtitle && (
              <>
                <br />
                {subtitle}
              </>
            )}
            {tags.length > 0 && (
              <>
                <br />
                {tags.join(', ')}
              </>
            )}
          </Meta>
        </HeroInner>
        <Me>
          <Character name="me" />
        </Me>
      </PageHero>

      <article style={{ position: 'relative', zIndex: 1 }}>
        <PageFrame style={{ paddingTop: 64, paddingBottom: 110 }}>
          {thumbnail && <Cover src={thumbnail} alt="" width={1200} height={675} unoptimized preload />}
          {children}
          <ArticleEnd>
            <InkButton type="button" onClick={() => copy(`${window.location.origin}/blog/${id}`)}>
              링크 복사
            </InkButton>
            <GiscusComments pagePath={`/blog/${id}`} pageTitle={title} />
          </ArticleEnd>
        </PageFrame>
        <GroundLine />
      </article>

      {next && <NextStory href={`/blog/${next.id}`} label="다음 글" headline={stripCategoryPrefix(next.title)} character="reader" />}
      {ToastUI}
    </>
  );
}

export default BlogDetailContent;

'use client';

import Link from 'next/link';
import styled from '@emotion/styled';
import { InkLink } from '@/components/common/InkButton';
import PageFrame from '@/components/common/layout/PageFrame';
import DeskLamp from '@/components/illustration/DeskLamp';
import { BlogPost } from '@/types/blog';
import { stripCategoryPrefix } from '@/utils/blog';
import { theme } from '@/styles/theme';

const Section = styled.section`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 100vh;
  padding: 120px 0;
  overflow: hidden;
  background: linear-gradient(${theme.colors.rule} 1px, transparent 1px) 0 0 / 100% 40px ${theme.colors.paper};
`;

const Inner = styled(PageFrame)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 56px clamp(40px, 8vw, 120px);
`;

const Posts = styled.div`
  flex: 1 1 320px;
  min-width: 0;
`;

const Heading = styled.h2`
  margin: 0 0 30px;
  ${theme.handwriting}
  font-size: clamp(38px, 5vw, 68px);
  line-height: 1.1;
`;

const PostLink = styled(Link)`
  display: block;
  padding: 20px 0;
  border-top: 2px solid ${theme.colors.border.medium};

  small {
    display: block;
    font-size: 13px;
    color: ${theme.colors.moss};
  }

  b {
    font-size: clamp(17px, 1.6vw, 20px);
    line-height: 1.6;
    background: linear-gradient(${theme.colors.butter}, ${theme.colors.butter}) 0 86% / 0% 36% no-repeat;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
    transition: background-size 0.5s;
  }

  &:hover b,
  &:focus-visible b {
    background-size: 100% 36%;
  }

  @media (prefers-reduced-motion: reduce) {
    b {
      transition: none;
    }
  }
`;

const Lamp = styled(DeskLamp)`
  flex: 1 1 320px;
  min-width: 0;
  max-width: 560px;
`;

function BlogSection({ posts }: { posts: BlogPost[] }) {
  return (
    <Section>
      <Inner>
        <Posts>
          <Heading>
            경험한 만큼
            <br />
            적어 둡니다
          </Heading>
          {posts.map(({ id, title, category, date }) => (
            <PostLink key={id} href={`/blog/${id}`}>
              <small>
                {category}, {date}
              </small>
              <b>{stripCategoryPrefix(title)}</b>
            </PostLink>
          ))}
          <InkLink href="/blog" style={{ marginTop: 16 }}>
            Blog 전체 보기
          </InkLink>
        </Posts>
        <Lamp />
      </Inner>
    </Section>
  );
}

export default BlogSection;

'use client';

import styled from '@emotion/styled';
import { theme } from '@/styles/theme';

/** 화면 좌우 여백과 최대 너비. 이 위에 위아래 여백을 더할 수 있도록 좌우만 지정한다. 화면 끝까지 닿는 면은 이 밖에, 글과 그림은 이 안에 둔다. */
const PageFrame = styled.div`
  width: 100%;
  max-width: calc(${theme.layout.containerMaxWidth} + 2 * ${theme.layout.gutter.desktop});
  margin: 0 auto;
  padding-left: ${theme.layout.gutter.mobile};
  padding-right: ${theme.layout.gutter.mobile};
  box-sizing: border-box;

  ${theme.media.tablet} {
    padding-left: ${theme.layout.gutter.tablet};
    padding-right: ${theme.layout.gutter.tablet};
  }

  ${theme.media.desktop} {
    padding-left: ${theme.layout.gutter.desktop};
    padding-right: ${theme.layout.gutter.desktop};
  }
`;

export default PageFrame;

'use client';

import styled from '@emotion/styled';
import { theme } from '@/styles/theme';

/** 글 안의 굵은 글씨에 형광펜을 칠한다. */
const HighlightedText = styled.div`
  min-width: 0;

  strong {
    font-weight: 700;
  }

  strong:not(:is(h1, h2, h3, h4) *) {
    background: linear-gradient(${theme.colors.butter}, ${theme.colors.butter}) 0 78% / 100% 42% no-repeat;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
  }
`;

export default HighlightedText;

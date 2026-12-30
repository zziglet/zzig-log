'use client';

import styled from '@emotion/styled';
import { theme } from '@/styles/theme';

export const FilterGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 26px;
`;

/** 고른 항목은 aria-pressed로 알리고 형광펜을 칠한다. */
const FilterButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 44px;
  min-height: 44px;
  justify-content: center;
  color: ${theme.colors.moss};
  ${theme.handwriting}
  font-size: 24px;

  &[aria-pressed='true'] {
    color: ${theme.colors.ink};
    background: linear-gradient(${theme.colors.butter}, ${theme.colors.butter}) 0 72% / 100% 34% no-repeat;
  }
`;

export default FilterButton;

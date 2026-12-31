'use client';

import Link from 'next/link';
import styled from '@emotion/styled';
import { theme } from '@/styles/theme';

/** 펜으로 두른 종이 버튼. data-primary를 붙이면 형광펜 색으로 채운다. */
const inkButtonStyles = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 18px;
  font-family: inherit;
  font-size: 15px;
  font-weight: 700;
  line-height: 1.3;
  color: ${theme.colors.ink};
  background-color: ${theme.colors.paper};
  ${theme.inkFrame}
  transition: background-color 0.2s;

  &[data-primary],
  &:hover {
    background-color: ${theme.colors.butter};
  }

  &:active {
    transform: translateY(1px);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const InkLink = styled(Link)`
  ${inkButtonStyles}
`;

export const InkAnchor = styled.a`
  ${inkButtonStyles}
`;

export const InkButton = styled.button`
  ${inkButtonStyles}
`;

/** 버튼 여러 개를 나란히 둔다. */
export const InkButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

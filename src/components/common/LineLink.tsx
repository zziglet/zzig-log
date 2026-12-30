'use client';

import Link from 'next/link';
import styled from '@emotion/styled';
import { theme } from '@/styles/theme';

const lineStyles = `
  display: inline-block;
  font-size: 15px;
  line-height: 42px;
  color: ${theme.colors.ink};
  border-bottom: 2px solid ${theme.colors.olive};
`;

/** 올리브색 밑줄이 있는 링크 */
const LineLink = styled(Link)`
  ${lineStyles}
`;

export const LineAnchor = styled.a`
  ${lineStyles}
`;

export const LineButton = styled.button`
  ${lineStyles}
  font-family: inherit;
`;

export default LineLink;

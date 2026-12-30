'use client';

import styled from '@emotion/styled';
import { CHARACTERS, CharacterName } from './characters';
import { INK_GROUP_PROPS } from './InkFilter';

const Figure = styled.svg`
  width: 100%;
  overflow: visible;

  [data-mood] {
    transition: opacity 0.3s;
  }

  &[data-glad='false'] [data-mood='glad'],
  &[data-glad='true'] [data-mood='default'] {
    opacity: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    [data-mood] {
      transition: none;
    }
  }
`;

interface CharacterProps {
  name: CharacterName;
  /** 웃는 얼굴로 바꾼다. */
  glad?: boolean;
  className?: string;
}

/** 옆의 글이 같은 내용을 전하므로 스크린리더에는 읽히지 않는다. */
function Character({ name, glad = false, className }: CharacterProps) {
  return (
    <Figure aria-hidden="true" viewBox="-125 -215 250 219" data-character="" data-glad={glad} className={className}>
      <g {...INK_GROUP_PROPS}>{CHARACTERS[name]}</g>
    </Figure>
  );
}

export default Character;

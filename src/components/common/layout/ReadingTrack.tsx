'use client';

import styled from '@emotion/styled';
import WalkingCat from '@/components/illustration/WalkingCat';
import { theme } from '@/styles/theme';

const Track = styled.div`
  position: sticky;
  bottom: 0;
  z-index: 5;
  height: 46px;
  margin-top: -46px;
  overflow: hidden;
  background: linear-gradient(transparent, ${theme.colors.paper} 48%);
  pointer-events: none;

  &::after {
    content: '';
    position: absolute;
    inset: auto 0 0;
    border-top: 3px solid ${theme.colors.ink};
  }
`;

const ReadingCat = styled(WalkingCat)`
  bottom: 1px;
  width: 58px;
`;

/** 읽은 만큼 걸어가는 고양이가 서는 줄. article의 맨 끝에 두면 글이 끝난 뒤 다음 면의 윗선이 된다. */
function ReadingTrack() {
  return (
    <Track aria-hidden="true">
      <ReadingCat follow="scroll" />
    </Track>
  );
}

export default ReadingTrack;

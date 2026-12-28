import { INK_COLORS } from './primitives';

/** 다이어리의 윗선. 부모는 position이 지정되어 있어야 하고, 부모의 아래쪽 끝에 그려진다. */
function GroundLine() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 10"
      preserveAspectRatio="none"
      style={{ position: 'absolute', left: 0, bottom: -5, width: '100%', height: 10, overflow: 'visible' }}
    >
      <path
        d="M0,6C80,3 160,8 260,5S460,7 560,5S760,3 860,6S1080,4 1200,6"
        fill="none"
        stroke={INK_COLORS.ink}
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export default GroundLine;

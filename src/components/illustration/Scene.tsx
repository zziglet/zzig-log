import { CharacterName } from './characters';
import { INK_GROUP_PROPS } from './InkFilter';
import { SCENES } from './scenes';

/** 인물이 있는 곳의 배경. 배경이 없는 인물이면 아무것도 그리지 않는다. */
function Scene({ name, className }: { name: CharacterName; className?: string }) {
  const scene = SCENES[name];
  if (!scene) return null;

  return (
    <svg aria-hidden="true" viewBox="-160 -215 520 219" className={className} style={{ width: '100%', overflow: 'visible' }}>
      <g {...INK_GROUP_PROPS}>{scene}</g>
    </svg>
  );
}

export default Scene;

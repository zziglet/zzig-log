'use client';

import { useRef } from 'react';
import styled from '@emotion/styled';
import { useAnimationLoop } from '@/hooks/useAnimationLoop';
import Cat from './Cat';

const LEG_SWING = 26;

const Walker = styled.div`
  position: absolute;
  left: 0;
  will-change: transform;
`;

interface WalkingCatProps {
  /** pointer: 마우스를 따라 걷는다. scroll: 페이지를 읽은 만큼 걷는다. wander: 혼자 오간다. */
  follow: 'pointer' | 'scroll' | 'wander';
  className?: string;
}

/** 부모의 폭 안에서 걷는 고양이. 부모는 position이 지정되어 있어야 한다. */
function WalkingCat({ follow, className }: WalkingCatProps) {
  const walkerRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const walk = useRef({ x: 0, speed: 0, step: 0, facing: 1, time: 0 });

  useAnimationLoop(({ time, still, pointer }) => {
    const walker = walkerRef.current;
    const body = bodyRef.current;
    const parent = walker?.parentElement;
    if (!walker || !body || !parent) return;

    const width = walker.offsetWidth;
    const area = parent.getBoundingClientRect();
    const reading = follow === 'scroll';
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;

    let target = area.width / 2;
    if (reading) target = width * 0.6 + (area.width - width * 1.3) * progress;
    else if (follow === 'wander') target = area.width * (still ? 0.5 : 0.5 + 0.38 * Math.sin(time / 1500));
    else if (pointer) target = Math.min(area.width - width, Math.max(width, pointer.x - area.left));

    const state = walk.current;
    // 화면 주사율이 달라도 같은 속도로 걷는다.
    const ticks = Math.min(3, Math.max(0.5, (time - (state.time || time)) / 16.7));
    state.time = time;
    if (!state.x || still) {
      state.x = target;
      state.speed = 0;
    }

    const distance = target - state.x;
    const [reach, maxSpeed, pull] = reading ? [1, 14, 0.09] : [46, 4.6, 0.03];
    const wanted = Math.abs(distance) > reach ? Math.sign(distance) * Math.min(maxSpeed, Math.abs(distance) * pull) : 0;
    state.speed += (wanted - state.speed) * Math.min(1, 0.14 * ticks);
    state.x += state.speed * ticks;
    state.step += Math.min(4, Math.abs(state.speed)) * 0.13 * ticks;
    if (Math.abs(state.speed) > 0.3) state.facing = Math.sign(state.speed);

    walker.style.transform = `translate3d(${(state.x - width / 2).toFixed(1)}px, 0, 0)`;
    body.style.transform = `scaleX(${state.facing})`;

    const swing = LEG_SWING * Math.min(1, Math.abs(state.speed) / 1.5);
    body.querySelectorAll<SVGGElement>('[data-leg]').forEach((leg, index) => {
      leg.setAttribute('transform', `rotate(${(Math.sin(state.step + (index % 2) * Math.PI) * swing).toFixed(1)} ${leg.dataset.leg} -16)`);
    });
    body.querySelector('[data-tail]')?.setAttribute('transform', `rotate(${(still ? 0 : Math.sin(time / 420) * 9).toFixed(1)} -26 -24)`);
  });

  return (
    <Walker ref={walkerRef} className={className}>
      <div ref={bodyRef}>
        <Cat />
      </div>
    </Walker>
  );
}

export default WalkingCat;

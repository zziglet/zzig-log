import type { AnimationFrame } from '@/hooks/useAnimationLoop';

const DEFAULT_HEAD_TOP = 192;
const TALK_INTERVAL = 2800;
/** 좁은 화면에서는 말풍선이 하나만 들어가므로 사람들과 나(-1)가 번갈아 말한다. */
const TALK_TURNS = [-1, 0, 1, 2, -1, 3, 4, -1, 5, 6];

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (from: number, to: number, t: number) => from + (to - from) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

interface StageOptions {
  /** 스크롤하며 만나는 사람 수 */
  stops: number;
  /** 스크롤에 없는 사람을 만나거나(순서) 그만 만날 때(null) */
  onPick: (index: number | null) => void;
}

interface Rig {
  figure: SVGElement;
  eyes: Element | null;
  head: Element | null;
  legs: SVGGElement[];
}

export interface StageController {
  layout: () => void;
  draw: (frame: AnimationFrame) => void;
  /** 사람을 눌렀을 때 걷지 않고 바로 만난다. */
  meet: (index: number) => void;
  leave: () => void;
}

/** 손그림 말풍선. 꼬리 끝은 말하는 사람 머리 위에 닿는다. */
function drawBubble(left: number, top: number, right: number, bottom: number, tipX: number, tipY: number): string {
  const corner = Math.min(16, (bottom - top) / 2, (right - left) / 2);
  const tail = clamp(tipX, left + corner + 9, right - corner - 9);
  const bend = mix(tail, tipX, 0.4);
  return [
    `M${left + corner},${top + 1}L${right - corner - 2},${top}Q${right},${top} ${right},${top + corner}`,
    `L${right - 1},${bottom - corner}Q${right - 1},${bottom} ${right - corner},${bottom}L${tail + 9},${bottom}`,
    `Q${bend + 4},${mix(bottom, tipY, 0.5)} ${tipX},${tipY}Q${bend - 4},${mix(bottom, tipY, 0.4)} ${tail - 9},${bottom}`,
    `L${left + corner + 2},${bottom - 1}Q${left},${bottom - 1} ${left + 1},${bottom - corner}`,
    `L${left},${top + corner}Q${left},${top + 1} ${left + corner},${top + 1}Z`,
  ].join('');
}

/**
 * 홈 첫 구간의 배치와 움직임. 매 프레임 바뀌는 값이 많아 React 상태를 거치지 않고 DOM을 직접 움직인다.
 * 요소는 data-stage 속성으로 찾고, 좌표는 가운데 놓인 data-stage="scene"의 왼쪽 위를 기준으로 한다.
 */
export function createStageController(walk: HTMLElement, { stops, onPick }: StageOptions): StageController {
  const all = <T extends Element = HTMLElement>(name: string) => [...walk.querySelectorAll<T>(`[data-stage='${name}']`)];
  const one = <T extends Element = HTMLElement>(name: string) => all<T>(name)[0];

  const view = one('view');
  const scene = one('scene');
  const paper = one('paper');
  const pagesBox = one('pages');
  const title = one('title');
  const me = one('me');
  const cat = one('cat');
  const hint = one('hint');
  const hintBubble = one<SVGPathElement>('hint-bubble');
  const people = all('person').sort((a, b) => Number(a.dataset.index) - Number(b.dataset.index));
  const backdrops = all('backdrop');
  const boards = all('board');
  const says = all('say');
  const bubbles = all<SVGPathElement>('bubble');
  const pages = all('page');

  const count = people.length;
  const marks = pages.map((page) => page.querySelector<HTMLElement>('[data-mark]'));
  const lines = says.map((say) => ({ scribble: say.querySelector<SVGPathElement>('path'), text: say.querySelector<HTMLElement>('span') }));
  const headTops = people.map((person) => Number(person.dataset.headTop) || DEFAULT_HEAD_TOP);
  const rigs: Rig[] = [...people, me].map((figure) => ({
    figure: figure.querySelector<SVGElement>('[data-character]')!,
    eyes: figure.querySelector('[data-eyes]'),
    head: figure.querySelector('[data-head]'),
    legs: [...figure.querySelectorAll<SVGGElement>('[data-leg]')],
  }));
  const catBody = cat.firstElementChild as HTMLElement;
  const catLegs = [...cat.querySelectorAll<SVGGElement>('[data-leg]')];
  const catTail = cat.querySelector('[data-tail]');
  const talkTurns = TALK_TURNS.filter((index) => index < count);

  // 화면 크기에 따라 정해지는 값
  let width = 0;
  let fullWidth = 0;
  let height = 0;
  let edge = 0;
  let isSmall = false;
  /** 가로로 눕힌 휴대폰처럼 낮은 화면 */
  let isShort = false;
  let ground = 0;
  let unit = 1;
  let crowdScale = 1;
  let boardWidth = 0;
  let boardHeight = 0;
  let sayWidths: number[] = [];
  let sayHeights: number[] = [];
  let hintWidth = 0;
  let hintHeight = 0;
  let scrollSpan = 1;

  // 움직이면서 바뀌는 값
  let picked: number | null = null;
  let pickedAt = 0;
  let isJumping = true;
  let focusTarget: 'close' | number | null = null;
  let position = 0;
  let step = 0;
  let lastTime = 0;
  let firstTime = 0;
  let boardLean = 0;
  let hintOpacity = 0;
  let hintRight = 0;
  let catX = 0;
  let catSpeed = 0;
  let catStep = 0;
  let catFacing = 1;
  const metAt: number[] = Array(count).fill(0);
  const reveal: number[] = Array(count).fill(0);

  const place = (element: HTMLElement, x: number, y: number, scaleX: number, opacity = 1, scaleY = scaleX) => {
    element.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${scaleX.toFixed(4)},${scaleY.toFixed(4)})`;
    element.style.opacity = String(opacity);
    element.style.visibility = opacity < 0.01 || x > fullWidth * 1.3 || x < -fullWidth ? 'hidden' : 'visible';
  };

  const getScroll = () => -walk.getBoundingClientRect().top;

  const layout = () => {
    width = scene.clientWidth;
    height = view.clientHeight;
    fullWidth = view.clientWidth;
    if (!width || !height) return;

    isShort = height < 520;
    isSmall = width < 768;
    edge = pagesBox.offsetLeft;
    ground = Math.round(height * (isShort ? 0.52 : isSmall ? 0.53 : height > width ? 0.6 : 0.66));
    paper.style.top = `${ground}px`;
    pagesBox.style.top = `${ground + (isShort ? 4 : isSmall ? 14 : 20)}px`;

    unit = (isSmall ? Math.min(height * 0.21, 178) : height * 0.285) / 190;
    [...people, me].forEach((element) => (element.style.width = `${250 * unit}px`));
    backdrops.forEach((element) => (element.style.width = `${520 * unit}px`));
    cat.style.width = `${130 * unit}px`;

    boardWidth = isSmall ? width * 0.58 : Math.min(width * 0.47, (ground - (isShort ? 98 : 112)) * 1.7);
    boardHeight = boardWidth / 1.7;
    boards.forEach((element) => {
      element.style.width = `${boardWidth}px`;
      element.style.height = `${boardHeight}px`;
    });

    says.forEach((say) => (say.style.fontSize = `${isSmall ? Math.min(27, width / 14.5) : clamp(width * 0.034, 30, 46)}px`));
    sayWidths = says.map((say) => say.offsetWidth);
    sayHeights = says.map((say) => say.offsetHeight);
    hintWidth = hint.offsetWidth;
    hintHeight = hint.offsetHeight;

    // 제목과 사람 머리 사이에 말풍선이 들어갈 자리를 남기고, 옆 사람과 포개지지 않을 만큼만 키운다.
    const freeHeight = ground - (title.offsetTop + title.offsetHeight);
    const bubbleHeight = (sayHeights[0] ?? 0) * (isSmall ? 0.72 : 0.62) + 35;
    const room = isSmall ? (width * 0.62) / 6 / (60 * unit) : (width * 0.53) / 6 / (96 * unit);
    crowdScale = clamp((freeHeight - bubbleHeight) / (192 * 1.05 * unit), isShort ? 0.4 : 0.5, clamp(room, 0.5, isSmall ? 0.95 : 0.84));

    scrollSpan = (walk.offsetHeight - height) / (stops + 0.25);
    if (!catX) catX = width * 0.34;
    walk.dataset.ready = '';
  };

  const pick = (index: number | null, shouldFocus: boolean) => {
    const previous = picked;
    picked = index;
    pickedAt = window.scrollY;
    isJumping = true;
    focusTarget = !shouldFocus ? null : index !== null ? 'close' : previous;
    onPick(index);
  };

  const meet = (index: number) => {
    if (index >= stops) {
      pick(index, true);
      return;
    }
    isJumping = true;
    window.scrollTo({ top: window.scrollY - getScroll() + scrollSpan * (index + 1) + (index < stops - 1 ? 2 : 0), behavior: 'instant' });
  };

  const leave = () => {
    if (picked !== null) pick(null, true);
  };

  const findSpeaker = (time: number, still: boolean, pointer: { x: number; y: number } | null, xs: number[], size: number): number => {
    if (position >= 0.5) return clamp(Math.round(position) - 1, 0, count - 1);
    if (still && !pointer) return 0;

    if (pointer && pointer.y <= ground) {
      if (pointer.y < ground - 270 * size) return -1;
      let closest = -1;
      let best = 62 * unit;
      xs.forEach((x, index) => {
        const distance = Math.abs(pointer.x - x);
        if (distance < best) {
          best = distance;
          closest = index;
        }
      });
      return closest;
    }

    const turn = Math.floor((time - firstTime) / TALK_INTERVAL);
    return width < 1000 ? talkTurns[turn % talkTurns.length] : turn % count;
  };

  const draw = ({ time, still, pointer: rawPointer }: AnimationFrame) => {
    if (!width || !count) return;
    const scroll = getScroll();
    if (scroll > walk.offsetHeight) return;

    // 다른 사람을 만나는 중에 스크롤하면 원래 자리로 돌아온다.
    if (picked !== null && Math.abs(window.scrollY - pickedAt) > 24) pick(null, false);

    const origin = scene.getBoundingClientRect();
    const pointer = rawPointer && { x: rawPointer.x - origin.left, y: rawPointer.y - origin.top };
    firstTime ||= time;
    const tick = clamp((time - (lastTime || time)) / 16.7, 0.5, 3);
    lastTime = time;

    // 스크롤을 어디까지 걸었는지로 바꾼다. 0은 첫 화면, n은 n번째 사람 앞이다.
    const raw = clamp(scroll / scrollSpan, 0, stops);
    const passed = Math.max(0, Math.min(stops - 1, Math.floor(raw)));
    const goal = picked !== null ? picked + 1 : stops ? passed + ease(clamp((raw - passed - 0.26) / 0.54)) : 0;
    if (isJumping) {
      isJumping = false;
      position = goal;
    }
    const before = position;
    const rest = goal - position;
    position = still || Math.abs(rest) < 0.0005 ? goal : position + clamp(rest * 0.13 * tick, -0.085 * tick, 0.085 * tick);
    const moved = position - before;
    const away = ease(clamp(position));
    step += moved * 26;

    // 이야기를 읽고 나면 표정이 풀린다.
    metAt.forEach((met, index) => {
      if (!met && Math.abs(position - index - 1) < 0.05) metAt[index] = time;
      if (met && (still || time - met > 1600)) rigs[index].figure.dataset.glad = 'true';
    });

    // 첫 화면에서는 모여 있고, 걸으면 한 명씩 만난다.
    const gap = fullWidth * 1.05;
    const meetX = width * (isSmall ? 0.27 : 0.215);
    const xs = people.map((_, index) => {
      const crowdX = width * ((isSmall ? 0.3 : 0.4) + ((isSmall ? 0.62 : 0.53) * index) / Math.max(1, count - 1));
      return mix(crowdX, meetX + (index + 1 - Math.max(1, position)) * gap, away);
    });
    const size = unit * mix(crowdScale, isSmall ? 0.5 : 0.58, away);
    const meX = mix(width * (isSmall ? 0.13 : 0.1), width * (isSmall ? 0.09 : 0.085), away);

    people.forEach((element, index) => {
      const scale = size * (1 + 0.05 * reveal[index] * (1 - away));
      place(element, xs[index] - 125 * scale, ground - 215 * scale, scale / unit);
    });
    backdrops.forEach((element, index) => {
      const x = xs[index] + (index + 1 - position) * gap * 0.1 - 160 * size;
      place(element, x, ground - 215 * size, size / unit, isSmall ? 0 : away);
    });
    boardLean = still ? 0 : mix(boardLean, pointer ? (pointer.x / width - 0.5) * -14 : 0, 0.08);
    boards.forEach((element, index) => {
      const x = width - boardWidth - edge + (index + 1 - position) * gap * 1.08 + boardLean * away;
      place(element, x, ground - boardHeight - 21, 1, clamp((position - 0.25) * 3));
    });
    place(me, meX - 125 * size, ground - 215 * size, size / unit);
    title.style.transform = `translate3d(${(-position * fullWidth * 0.75).toFixed(1)}px,0,0)`;
    title.style.opacity = String(1 - clamp(position * 1.6));

    // 누구의 마음을 읽는 중인지
    const speaker = findSpeaker(time, still, pointer, xs, size);
    const isMeeting = position >= 0.5;
    const sayScale = mix(isSmall ? 0.72 : 0.62, isShort ? 0.66 : 0.86, away);
    const padX = mix(isSmall ? 11 : 14, isSmall ? 14 : 20, away);
    const padY = mix(5, isSmall ? 7 : 9, away);
    const margin = isSmall ? 14 : 20;

    says.forEach((say, index) => {
      const wanted = index === speaker && (!isMeeting || Math.abs(position - index - 1) < 0.3) ? 1 : 0;
      reveal[index] = still ? wanted : mix(reveal[index], wanted, wanted ? 0.09 : 0.14);
      const shown = reveal[index];
      const sayWidth = sayWidths[index] * sayScale;
      const metX = edge + padX + (index + 1 - position) * gap;
      const openX = isMeeting ? metX : clamp(mix(xs[index] - sayWidth / 2, metX, away), margin + padX, width - sayWidth - margin - padX);

      // 말하기 전에는 머리 위의 작은 낙서였다가 말풍선으로 커진다.
      const open = Math.max(shown, away);
      const grow = mix(0.24, 1, open);
      const scaleY = sayScale * mix(0.8, 1, open);
      const x = mix(xs[index] - (sayWidth * 0.24) / 2, openX, open);
      const head = ground - headTops[index] * size * (1 + 0.05 * shown * (1 - away)) - 5;
      const foot = mix(head - mix(4, 12, shown), isSmall ? ground - boardHeight - 32 : head - 16, away);
      const y = foot - padY * open - sayHeights[index] * scaleY;
      const bob = still ? 0 : Math.sin(time / 700 + index) * 2 * (1 - shown);

      // 말풍선과 겹치는 옆 사람의 낙서는 잠시 비켜 준다.
      let opacity = 1;
      if (!isMeeting && index !== speaker && speaker >= 0) {
        const speakerWidth = sayWidths[speaker] * sayScale;
        const left = clamp(xs[speaker] - speakerWidth / 2, margin + padX, width - speakerWidth - margin - padX);
        if (xs[index] > left - 46 && xs[index] < left + speakerWidth + 46) opacity = 1 - clamp(reveal[speaker] * 3);
      }
      if (!isMeeting && speaker < 0 && xs[index] < hintRight + 34) opacity = 1 - clamp(hintOpacity * 3);
      if (!isMeeting && isSmall && index % 2) opacity *= clamp(shown * 5);
      place(say, x, y + bob, sayScale * grow, opacity, scaleY);

      const bubbleOpacity = Math.abs(xs[index]) < fullWidth * 1.5 ? clamp(shown * 4 - 0.2) : 0;
      bubbles[index].setAttribute('opacity', bubbleOpacity.toFixed(2));
      if (bubbleOpacity) bubbles[index].setAttribute('d', drawBubble(x - padX, y - padY, x + sayWidth * grow + padX, foot, xs[index], head));

      const { scribble, text } = lines[index];
      if (scribble) {
        scribble.style.strokeDashoffset = String(-shown);
        scribble.style.opacity = shown > 0.97 ? '0' : '1';
      }
      if (text) text.style.clipPath = `inset(-20% ${((1 - shown) * 100).toFixed(1)}% -20% 0)`;
    });

    const hintScale = isShort ? 0.7 : isSmall ? 0.8 : 0.9;
    const hintWanted = position < 0.3 && (width >= 1000 || speaker < 0) ? 1 : 0;
    hintOpacity = still ? hintWanted : mix(hintOpacity, hintWanted, 0.14);
    const hintX = clamp(meX - (hintWidth * hintScale) / 2, margin + 12, width - hintWidth * hintScale - 26);
    const hintFoot = ground - 196 * size - 17;
    const hintShown = hintOpacity * clamp(1 - position * 3);
    hintRight = hintX + hintWidth * hintScale + 12;
    place(hint, hintX, hintFoot - 5 - hintHeight * hintScale, hintScale, hintShown);
    hintBubble.setAttribute('opacity', hintShown.toFixed(2));
    hintBubble.setAttribute('d', drawBubble(hintX - 12, hintFoot - 10 - hintHeight * hintScale, hintRight, hintFoot, meX, hintFoot + 12));

    // 시선과 걸음. 마우스가 없으면 나와 말하는 사람이 서로를 본다.
    rigs.forEach(({ eyes, head, legs }, index) => {
      const isMe = index === count;
      const x = isMe ? meX : xs[index];
      const y = ground - 150 * size;
      const target = pointer ?? { x: isMe ? xs[Math.max(0, speaker)] : meX, y: y + (isMe ? 0 : 6) };
      const angle = Math.atan2(target.y - y, target.x - x);
      const reach = Math.min(1, Math.hypot(target.x - x, target.y - y) / 90);
      const nod = still ? 0 : Math.sin(time / 900 + index * 1.7) * 1.2;
      eyes?.setAttribute('transform', `translate(${(Math.cos(angle) * 4.6 * reach).toFixed(1)} ${(Math.sin(angle) * 3.6 * reach).toFixed(1)})`);
      head?.setAttribute('transform', `rotate(${(Math.cos(angle) * 3 * reach + nod).toFixed(2)} 0 -122)`);

      const stride = isMe || position < 1 ? clamp(Math.abs(moved) * 260) : 0;
      legs.forEach((leg, side) =>
        leg.setAttribute('transform', `rotate(${(Math.sin(step + side * Math.PI) * 24 * stride).toFixed(1)} ${leg.dataset.leg} -50)`),
      );
    });

    pages.forEach((page, index) => {
      const opacity = clamp(1 - Math.abs(position - index) * 2.6);
      page.style.opacity = opacity.toFixed(2);
      page.style.visibility = opacity < 0.02 ? 'hidden' : 'visible';
      page.style.transform = `translateY(${((position - index) * -24).toFixed(1)}px)`;
      marks[index]?.style.setProperty('--mark', `${(clamp((opacity - 0.55) / 0.4) * 100).toFixed(0)}%`);
    });

    // 고양이는 다이어리 윗선을 따라 마우스를 쫓아온다.
    const catGoal = pointer ? clamp(pointer.x, 40, width - 40) : width * (isSmall ? 0.4 : 0.33 + 0.05 * Math.sin(time / 4200));
    const distance = catGoal - catX;
    const wantedSpeed = Math.abs(distance) > 46 ? Math.sign(distance) * Math.min(4.6, Math.abs(distance) * 0.03) : 0;
    catSpeed = still ? 0 : mix(catSpeed, wantedSpeed, 0.12);
    catX = still ? catGoal : catX + catSpeed * tick;
    catStep += Math.abs(catSpeed) * 0.13 * tick;
    if (Math.abs(catSpeed) > 0.3) catFacing = Math.sign(catSpeed);
    const catScale = mix(isSmall ? 0.8 : Math.min(1, crowdScale / 0.8), 0.6, away);
    place(cat, catX - 65 * unit * catScale, ground - 75 * unit * catScale, catScale);
    catBody.style.transform = `scaleX(${catFacing})`;
    const catStride = 26 * clamp(Math.abs(catSpeed) / 1.5);
    catLegs.forEach((leg, index) =>
      leg.setAttribute('transform', `rotate(${(Math.sin(catStep + (index % 2) * Math.PI) * catStride).toFixed(1)} ${leg.dataset.leg} -16)`),
    );
    catTail?.setAttribute('transform', `rotate(${(still ? 0 : Math.sin(time / 420) * 9).toFixed(1)} -26 -24)`);

    // 누른 사람이 화면 밖으로 나가 초점을 잃으므로, 도착한 뒤에 쓸 버튼으로 옮긴다.
    if (focusTarget !== null) {
      const target = focusTarget === 'close' ? one('close') : people[focusTarget];
      focusTarget = null;
      target?.focus({ preventScroll: true });
    }
  };

  return { layout, draw, meet, leave };
}

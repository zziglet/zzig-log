import type { AnimationFrame } from '@/hooks/useAnimationLoop';

const DEFAULT_HEAD_TOP = 192;
const TALK_INTERVAL = 2800;
/** 지나가는 마우스에는 반응하지 않도록 이만큼 머물렀을 때 펼친다. */
const HOVER_DELAY = 130;
/** 태블릿에서는 말풍선이 하나만 들어가므로 사람들과 나(-1)가 번갈아 말한다. */
const TALK_TURNS = [-1, 0, 1, 2, -1, 3, 4, -1, 5, 6];
const SAY_SCALE = 0.62;
const HINT_SCALE = 0.9;
const MARGIN = 20;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (from: number, to: number, t: number) => from + (to - from) * t;

interface Point {
  x: number;
  y: number;
}

interface Rig {
  figure: SVGElement;
  eyes: Element | null;
  head: Element | null;
}

export interface StageController {
  layout: () => void;
  draw: (frame: AnimationFrame) => void;
  /** 그 사람의 이야기를 아래에 펼친다. */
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
 * 홈 첫 화면의 배치와 움직임. 매 프레임 바뀌는 값이 많아 React 상태를 거치지 않고 DOM을 직접 움직인다.
 * 요소는 data-stage 속성으로 찾고, 좌표는 가운데 놓인 data-stage="scene"의 왼쪽 위를 기준으로 한다.
 * @param onPick 펼친 사람이 바뀔 때 부른다. 소개로 돌아가면 null이다.
 */
export function createStageController(stage: HTMLElement, onPick: (index: number | null) => void): StageController {
  const all = <T extends Element = HTMLElement>(name: string) => [...stage.querySelectorAll<T>(`[data-stage='${name}']`)];
  const one = <T extends Element = HTMLElement>(name: string) => all<T>(name)[0];

  const scene = one('scene');
  const paper = one('paper');
  const pagesBox = one('pages');
  const title = one('title');
  const me = one('me');
  const cat = one('cat');
  const hint = one('hint');
  const hintBubble = one<SVGPathElement>('hint-bubble');
  const people = all('person');
  const says = all('say');
  const bubbles = all<SVGPathElement>('bubble');
  /** 첫 장은 내 소개, 그다음은 사람들의 이야기 */
  const pages = all('page');

  const count = people.length;
  const marks = pages.map((page) => page.querySelector<HTMLElement>('[data-mark]'));
  const lines = says.map((say) => ({ scribble: say.querySelector<SVGPathElement>('path'), text: say.querySelector<HTMLElement>('span') }));
  const headTops = people.map((person) => Number(person.dataset.headTop) || DEFAULT_HEAD_TOP);
  const rigs: Rig[] = [...people, me].map((figure) => ({
    figure: figure.querySelector<SVGElement>('[data-character]')!,
    eyes: figure.querySelector('[data-eyes]'),
    head: figure.querySelector('[data-head]'),
  }));
  const catBody = cat.firstElementChild as HTMLElement;
  const catLegs = [...cat.querySelectorAll<SVGGElement>('[data-leg]')];
  const catTail = cat.querySelector('[data-tail]');
  const talkTurns = TALK_TURNS.filter((index) => index < count);

  // 화면 크기에 따라 정해지는 값
  let width = 0;
  let ground = 0;
  let unit = 1;
  let crowdScale = 1;
  let sayWidths: number[] = [];
  let sayHeights: number[] = [];
  let hintWidth = 0;
  let hintHeight = 0;

  // 움직이면서 바뀌는 값
  let picked: number | null = null;
  let hovered = -1;
  let hoveredAt = 0;
  let hasOpened = false;
  let lastTime = 0;
  let firstTime = 0;
  let hintOpacity = 0;
  let hintRight = 0;
  let catX = 0;
  let catSpeed = 0;
  let catStep = 0;
  let catFacing = 1;
  const metAt: number[] = Array(count).fill(0);
  const reveal: number[] = Array(count).fill(0);
  const dims: number[] = Array(count).fill(1);
  const pageOpacity: number[] = pages.map((_, index) => (index ? 0 : 1));

  const place = (element: HTMLElement, x: number, y: number, scaleX: number, opacity = 1, scaleY = scaleX) => {
    element.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${scaleX.toFixed(4)},${scaleY.toFixed(4)})`;
    element.style.opacity = String(opacity);
    element.style.visibility = opacity < 0.01 ? 'hidden' : 'visible';
  };

  const layout = () => {
    width = scene.clientWidth;
    const height = scene.clientHeight;
    // 휴대폰에서는 이 화면을 숨기므로 크기가 0이다.
    if (!width || !height) return;

    ground = Math.round(height * (height > width ? 0.6 : 0.66));
    paper.style.top = `${ground}px`;
    pagesBox.style.top = `${ground + 20}px`;

    unit = (height * 0.285) / 190;
    [...people, me].forEach((element) => (element.style.width = `${250 * unit}px`));
    cat.style.width = `${130 * unit}px`;

    says.forEach((say) => (say.style.fontSize = `${clamp(width * 0.034, 30, 46)}px`));
    sayWidths = says.map((say) => say.offsetWidth);
    sayHeights = says.map((say) => say.offsetHeight);
    hintWidth = hint.offsetWidth;
    hintHeight = hint.offsetHeight;

    // 제목과 사람 머리 사이에 말풍선이 들어갈 자리를 남기고, 옆 사람과 포개지지 않을 만큼만 키운다.
    const freeHeight = ground - (title.offsetTop + title.offsetHeight);
    const bubbleHeight = (sayHeights[0] ?? 0) * SAY_SCALE + 35;
    const room = (width * 0.53) / 6 / (96 * unit);
    crowdScale = clamp((freeHeight - bubbleHeight) / (192 * 1.05 * unit), 0.5, clamp(room, 0.5, 0.84));

    if (!catX) catX = width * 0.34;
    stage.dataset.ready = '';
  };

  const pick = (index: number | null) => {
    if (picked === index) return;
    picked = index;
    if (index !== null) metAt[index] ||= performance.now();
    onPick(index);
  };

  /** 마우스가 가리키는 사람. 없으면 -1이다. */
  const findHovered = (pointer: Point | null, xs: number[], size: number): number => {
    if (!pointer || pointer.y > ground || pointer.y < ground - 270 * size) return -1;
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
  };

  const openHovered = (over: number, time: number, still: boolean) => {
    if (over !== hovered) {
      hovered = over;
      hoveredAt = time;
      hasOpened = false;
    }
    if (over < 0 || hasOpened || (!still && time - hoveredAt < HOVER_DELAY)) return;
    // 한 번만 펼쳐야 Escape로 닫은 뒤에 바로 다시 열리지 않는다.
    hasOpened = true;
    pick(over);
  };

  const findSpeaker = (time: number, still: boolean, pointer: Point | null): number => {
    if (hovered >= 0) return hovered;
    if (picked !== null) return picked;
    if (pointer && pointer.y <= ground) return -1;
    if (still) return 0;
    const turn = Math.floor((time - firstTime) / TALK_INTERVAL);
    return width < 1000 ? talkTurns[turn % talkTurns.length] : turn % count;
  };

  const draw = ({ time, still, pointer: rawPointer }: AnimationFrame) => {
    if (!width || !count) return;
    const origin = scene.getBoundingClientRect();
    if (origin.bottom < 0) return;

    const pointer = rawPointer && { x: rawPointer.x - origin.left, y: rawPointer.y - origin.top };
    firstTime ||= time;
    const tick = clamp((time - (lastTime || time)) / 16.7, 0.5, 3);
    lastTime = time;

    const size = unit * crowdScale;
    const meX = width * 0.1;
    const xs = people.map((_, index) => width * (0.4 + (0.53 * index) / Math.max(1, count - 1)));

    openHovered(findHovered(pointer, xs, size), time, still);
    const speaker = findSpeaker(time, still, pointer);

    // 이야기를 읽고 나면 표정이 풀린다.
    metAt.forEach((met, index) => {
      if (met && (still || time - met > 1600)) rigs[index].figure.dataset.glad = 'true';
    });

    people.forEach((element, index) => {
      const scale = size * (1 + 0.05 * reveal[index]);
      const dim = picked !== null && picked !== index ? 0.38 : 1;
      dims[index] = still ? dim : mix(dims[index], dim, 0.16);
      place(element, xs[index] - 125 * scale, ground - 215 * scale, scale / unit, dims[index]);
    });
    place(me, meX - 125 * size, ground - 215 * size, size / unit);

    says.forEach((say, index) => {
      const wanted = index === speaker ? 1 : 0;
      reveal[index] = still ? wanted : mix(reveal[index], wanted, wanted ? 0.09 : 0.14);
      const shown = reveal[index];
      const sayWidth = sayWidths[index] * SAY_SCALE;
      const getLeft = (person: number, textWidth: number) => clamp(xs[person] - textWidth / 2, MARGIN + 14, width - textWidth - MARGIN - 14);

      // 말하기 전에는 머리 위의 작은 낙서였다가 말풍선으로 커진다.
      const grow = mix(0.24, 1, shown);
      const scaleY = SAY_SCALE * mix(0.8, 1, shown);
      const x = mix(xs[index] - (sayWidth * 0.24) / 2, getLeft(index, sayWidth), shown);
      const head = ground - headTops[index] * size * (1 + 0.05 * shown) - 5;
      const foot = head - mix(4, 12, shown);
      const y = foot - 5 * shown - sayHeights[index] * scaleY;
      const bob = still ? 0 : Math.sin(time / 700 + index) * 2 * (1 - shown);

      // 말풍선과 겹치는 옆 사람의 낙서는 잠시 비켜 준다.
      let opacity = 1;
      if (speaker >= 0 && index !== speaker) {
        const speakerWidth = sayWidths[speaker] * SAY_SCALE;
        const left = getLeft(speaker, speakerWidth);
        if (xs[index] > left - 46 && xs[index] < left + speakerWidth + 46) opacity = 1 - clamp(reveal[speaker] * 3);
      }
      if (speaker < 0 && xs[index] < hintRight + 34) opacity = 1 - clamp(hintOpacity * 3);
      place(say, x, y + bob, SAY_SCALE * grow, opacity, scaleY);

      const bubbleOpacity = clamp(shown * 4 - 0.2);
      bubbles[index].setAttribute('opacity', bubbleOpacity.toFixed(2));
      if (bubbleOpacity) bubbles[index].setAttribute('d', drawBubble(x - 14, y - 5, x + sayWidth * grow + 14, foot, xs[index], head));

      const { scribble, text } = lines[index];
      if (scribble) {
        scribble.style.strokeDashoffset = String(-shown);
        scribble.style.opacity = shown > 0.97 ? '0' : '1';
      }
      if (text) text.style.clipPath = `inset(-20% ${((1 - shown) * 100).toFixed(1)}% -20% 0)`;
    });

    const hintWanted = width >= 1000 || speaker < 0 ? 1 : 0;
    hintOpacity = still ? hintWanted : mix(hintOpacity, hintWanted, 0.14);
    const hintX = clamp(meX - (hintWidth * HINT_SCALE) / 2, MARGIN + 12, width - hintWidth * HINT_SCALE - 26);
    const hintFoot = ground - 196 * size - 17;
    hintRight = hintX + hintWidth * HINT_SCALE + 12;
    place(hint, hintX, hintFoot - 5 - hintHeight * HINT_SCALE, HINT_SCALE, hintOpacity);
    hintBubble.setAttribute('opacity', hintOpacity.toFixed(2));
    hintBubble.setAttribute('d', drawBubble(hintX - 12, hintFoot - 10 - hintHeight * HINT_SCALE, hintRight, hintFoot, meX, hintFoot + 12));

    // 마우스가 없으면 나와 말하는 사람이 서로를 본다.
    rigs.forEach(({ eyes, head }, index) => {
      const isMe = index === count;
      const x = isMe ? meX : xs[index];
      const y = ground - 150 * size;
      const target = pointer ?? { x: isMe ? xs[Math.max(0, speaker)] : meX, y: y + (isMe ? 0 : 6) };
      const angle = Math.atan2(target.y - y, target.x - x);
      const reach = Math.min(1, Math.hypot(target.x - x, target.y - y) / 90);
      const nod = still ? 0 : Math.sin(time / 900 + index * 1.7) * 1.2;
      eyes?.setAttribute('transform', `translate(${(Math.cos(angle) * 4.6 * reach).toFixed(1)} ${(Math.sin(angle) * 3.6 * reach).toFixed(1)})`);
      head?.setAttribute('transform', `rotate(${(Math.cos(angle) * 3 * reach + nod).toFixed(2)} 0 -122)`);
    });

    const openPage = picked === null ? 0 : picked + 1;
    pages.forEach((page, index) => {
      // 두 장의 글이 겹쳐 보이지 않도록 앞 장은 바로 치우고 새 장만 서서히 띄운다.
      pageOpacity[index] = index !== openPage ? 0 : still ? 1 : mix(pageOpacity[index], 1, 0.16);
      page.style.opacity = pageOpacity[index].toFixed(2);
      page.style.visibility = index === openPage ? 'visible' : 'hidden';
      marks[index]?.style.setProperty('--mark', `${(clamp((pageOpacity[index] - 0.55) / 0.4) * 100).toFixed(0)}%`);
    });

    // 고양이는 다이어리 윗선을 따라 마우스를 쫓아온다.
    const catGoal = pointer ? clamp(pointer.x, 40, width - 40) : width * (0.33 + 0.05 * Math.sin(time / 4200));
    const distance = catGoal - catX;
    const wantedSpeed = Math.abs(distance) > 46 ? Math.sign(distance) * Math.min(4.6, Math.abs(distance) * 0.03) : 0;
    catSpeed = still ? 0 : mix(catSpeed, wantedSpeed, 0.12);
    catX = still ? catGoal : catX + catSpeed * tick;
    catStep += Math.abs(catSpeed) * 0.13 * tick;
    if (Math.abs(catSpeed) > 0.3) catFacing = Math.sign(catSpeed);
    const catScale = Math.min(1, crowdScale / 0.8);
    place(cat, catX - 65 * unit * catScale, ground - 75 * unit * catScale, catScale);
    catBody.style.transform = `scaleX(${catFacing})`;
    const catStride = 26 * clamp(Math.abs(catSpeed) / 1.5);
    catLegs.forEach((leg, index) =>
      leg.setAttribute('transform', `rotate(${(Math.sin(catStep + (index % 2) * Math.PI) * catStride).toFixed(1)} ${leg.dataset.leg} -16)`),
    );
    catTail?.setAttribute('transform', `rotate(${(still ? 0 : Math.sin(time / 420) * 9).toFixed(1)} -26 -24)`);
  };

  return { layout, draw, meet: pick, leave: () => pick(null) };
}

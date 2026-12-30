import { ReactNode } from 'react';

/** 일러스트에 쓰는 색. 글자나 배경은 theme.colors를 쓴다. */
export const INK_COLORS = {
  ink: '#33372a',
  olive: '#6d7748',
  sage: '#a4ac86',
  butter: '#e6cd86',
  peach: '#dba07e',
  paper: '#fbf8ec',
  skin: '#f3dcc3',
  navy: '#5a6478',
  hair: '#8f5f3f',
  oat: '#efe6d0',
  clay: '#c98d72',
  cat: '#4a4c3f',
};

interface LineProps {
  d: string;
  width?: number;
  fill?: string;
  stroke?: string;
}

export function Line({ d, width = 2.6, fill = 'none', stroke = INK_COLORS.ink }: LineProps) {
  return <path d={d} fill={fill} stroke={stroke} strokeWidth={width} />;
}

/** 색이 선에서 살짝 어긋난 손그림 도형 */
export function Shape({ d, fill, width }: { d: string; fill: string; width?: number }) {
  return (
    <>
      <path d={d} fill={fill} transform="translate(2.5 2)" />
      <Line d={d} width={width} />
    </>
  );
}

/** 팔, 다리, 꼬리처럼 테두리가 있는 굵은 선 */
export function Limb({ d, fill, width = 11 }: { d: string; fill: string; width?: number }) {
  return (
    <>
      <Line d={d} width={width + 5} />
      <Line d={d} width={width} stroke={fill} />
    </>
  );
}

export function Hand({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r="5.5" fill={INK_COLORS.skin} stroke={INK_COLORS.ink} strokeWidth="2.4" />;
}

/** data-mood는 Character의 mood에 따라 한쪽만 보인다. */
export function Face({ mouth = 'M-4,-136C-1,-133 4,-133 7,-136', brow }: { mouth?: string; brow?: string }) {
  return (
    <>
      <ellipse cx="-15" cy="-139" rx="5" ry="3.4" fill={INK_COLORS.peach} opacity=".6" />
      <ellipse cx="18" cy="-139" rx="5" ry="3.4" fill={INK_COLORS.peach} opacity=".6" />
      <g data-eyes="">
        <ellipse cx="-9" cy="-149" rx="2.7" ry="3.6" fill={INK_COLORS.ink} />
        <ellipse cx="12" cy="-149" rx="2.7" ry="3.6" fill={INK_COLORS.ink} />
      </g>
      <g data-mood="default">
        <Line d={mouth} width={2.2} />
        {brow && <Line d={brow} width={2} />}
      </g>
      <g data-mood="glad">
        <Line d="M-6,-137C-2,-131 5,-131 9,-137" width={2.2} />
      </g>
    </>
  );
}

const HEAD = 'M-28,-150C-29,-170 -15,-181 1,-181C18,-181 29,-168 28,-149C27,-131 15,-122 0,-122C-16,-122 -27,-132 -28,-150Z';
const BODY = 'M-19,-124C-27,-102 -31,-74 -31,-48C-12,-44 12,-44 31,-48C31,-74 27,-102 19,-124C8,-119 -8,-119 -19,-124Z';

function Leg({ x, fill }: { x: number; fill: string }) {
  return (
    <g data-leg={x}>
      <Limb d={`M${x},-50L${x},-7`} fill={fill} width={10} />
      <path
        d={`M${x - 8},-7C${x - 8},-13 ${x + 6},-14 ${x + 14},-6C${x + 17},-1 ${x + 12},1 ${x - 6},1C${x - 10},1 ${x - 9},-4 ${x - 8},-7Z`}
        fill={INK_COLORS.ink}
      />
    </g>
  );
}

interface PersonProps {
  top: string;
  legs: string;
  hair: ReactNode;
  face: ReactNode;
  /** 몸 뒤에 그리는 것 (긴 머리, 가방) */
  back?: ReactNode;
  /** 몸과 머리 사이에 그리는 것 (옷 장식) */
  arms?: ReactNode;
  /** 맨 앞에 그리는 것 (팔, 든 물건) */
  front?: ReactNode;
}

export function Person({ top, legs, hair, face, back, arms, front }: PersonProps) {
  return (
    <>
      <Leg x={-13} fill={legs} />
      <Leg x={13} fill={legs} />
      {back}
      <Shape d={BODY} fill={top} />
      {arms}
      <g data-head="">
        <Shape d={HEAD} fill={INK_COLORS.skin} />
        {face}
        {hair}
      </g>
      {front}
    </>
  );
}

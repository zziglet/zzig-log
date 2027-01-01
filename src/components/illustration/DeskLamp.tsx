'use client';

import { useId, useState } from 'react';
import { keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { INK_GROUP_PROPS } from './InkFilter';
import { INK_COLORS, Line, Shape } from './primitives';

const { olive, sage, peach, paper } = INK_COLORS;

const LEVELS = [
  { label: '밝게', opacity: 1 },
  { label: '은은하게', opacity: 0.5 },
  { label: '꺼짐', opacity: 0 },
];

const turnOn = keyframes`
  0%, 9% { opacity: 0; }
  11% { opacity: 0.8; }
  15% { opacity: 0.15; }
  24% { opacity: 0.2; }
  27% { opacity: 0.95; }
  33% { opacity: 0.45; }
  38%, 100% { opacity: 1; }
`;

const breathe = keyframes`
  0%, 100% { opacity: 1; }
  30% { opacity: 0.88; }
  42% { opacity: 0.96; }
  46% { opacity: 0.8; }
  50% { opacity: 0.95; }
  72% { opacity: 0.86; }
`;

const rise = keyframes`
  50% { transform: translateY(-5px); opacity: 0.45; }
`;

const Wrapper = styled.div`
  position: relative;

  svg {
    width: 100%;
    overflow: visible;
  }
`;

const Light = styled.g`
  transition: opacity 0.5s;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Flicker = styled.g`
  animation:
    ${turnOn} 1.5s linear both,
    ${breathe} 5.5s ease-in-out 1.5s infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Steam = styled.g`
  animation: ${rise} 3.4s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const ShadeButton = styled.button`
  position: absolute;
  left: 56%;
  top: 6%;
  width: 24%;
  height: 26%;
  min-height: 44px;
`;

/** 책상 위 스탠드. 갓을 누르면 밝기가 바뀐다. */
function DeskLamp({ className }: { className?: string }) {
  const id = useId();
  const [level, setLevel] = useState(0);
  const { label, opacity } = LEVELS[level];

  return (
    <Wrapper className={className}>
      <svg aria-hidden="true" viewBox="0 0 520 380">
        <defs>
          <clipPath id={`${id}desk`}>
            <path d="M-200,-200L720,-200L720,312L-200,312Z" />
          </clipPath>
          <radialGradient id={`${id}beam`} gradientUnits="userSpaceOnUse" cx="346" cy="88" r="270">
            <stop offset="0" stopColor="#fff6cf" />
            <stop offset=".35" stopColor="#ffe9a0" stopOpacity=".78" />
            <stop offset="1" stopColor="#ffdf8c" stopOpacity=".12" />
          </radialGradient>
          <radialGradient id={`${id}halo`}>
            <stop offset="0" stopColor="#ffefb8" stopOpacity=".85" />
            <stop offset=".5" stopColor="#ffe9a6" stopOpacity=".28" />
            <stop offset="1" stopColor="#ffe9a6" stopOpacity="0" />
          </radialGradient>
          <filter id={`${id}soft`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        <Light data-testid="lamp-light" style={{ opacity }}>
          <Flicker>
            <g clipPath={`url(#${id}desk)`}>
              <ellipse cx="330" cy="210" rx="290" ry="230" fill={`url(#${id}halo)`} />
              <path d="M318,98L196,345L474,345L384,98Z" fill={`url(#${id}beam)`} filter={`url(#${id}soft)`} />
              <ellipse cx="333" cy="310" rx="150" ry="26" fill={`url(#${id}halo)`} />
            </g>
          </Flicker>
        </Light>

        <g {...INK_GROUP_PROPS}>
          <g transform="rotate(6 352 48)">
            <Light style={{ opacity }}>
              <ellipse cx="352" cy="98" rx="24" ry="9" fill="#fffbe6" />
            </Light>
            <Shape d="M312,96C314,62 336,48 352,48C370,48 390,64 392,96Z" fill={olive} />
          </g>
          <Line d="M352,50C352,30 372,20 392,26C430,40 446,90 446,150L446,312" width={5} />
          <Shape d="M416,312L476,312L476,300C466,294 426,294 416,300Z" fill={olive} />

          <Shape d="M60,312L60,292L214,292L214,312Z" fill={peach} />
          <Shape d="M74,292L74,270L200,270L200,292Z" fill={paper} />
          <Shape d="M66,270L66,252L206,252L206,270Z" fill={sage} />
          <Line d="M84,302L120,302M92,281L130,281M84,261L110,261" width={2} />

          <Shape d="M232,304C262,288 296,290 318,302C340,290 376,288 404,304L404,312L232,312Z" fill={paper} />
          <Line d="M318,302L318,312M250,301C268,296 286,296 302,301M334,301C350,296 370,296 388,301" width={2} />
          <Line d="M352,292L392,258" width={5} stroke={peach} />

          <Shape d="M92,252L92,214L142,214L142,252Z" fill={paper} />
          <Line d="M142,222C158,220 158,244 142,242" width={3} />
          <Steam>
            <Line d="M106,204C100,194 112,188 106,176M126,204C120,194 132,188 126,176" width={2.2} />
          </Steam>

          <Line d="M10,313L510,313" width={3.4} />
          <Line d="M50,313L42,378M470,313L478,378" width={3.4} />
        </g>
      </svg>
      <ShadeButton type="button" aria-label={`조명 밝기 바꾸기, 현재 ${label}`} onClick={() => setLevel((prev) => (prev + 1) % LEVELS.length)} />
    </Wrapper>
  );
}

export default DeskLamp;

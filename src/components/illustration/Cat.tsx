import { INK_COLORS, Limb } from './primitives';

const { cat, ink, butter, paper } = INK_COLORS;
const LEGS = [-18, -8, 10, 19];

function Cat({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="-60 -70 120 72" className={className} style={{ width: '100%', overflow: 'visible' }}>
      <g strokeLinecap="round" strokeLinejoin="round">
        <g data-tail="">
          <Limb d="M-26,-24C-44,-26 -46,-44 -36,-54" fill={cat} width={5} />
        </g>
        {LEGS.map((x) => (
          <g key={x} data-leg={x}>
            <Limb d={`M${x},-16L${x},-3`} fill={cat} width={5} />
          </g>
        ))}
        <path d="M-30,-24C-30,-38 -8,-37 6,-36C20,-38 28,-30 26,-20C24,-10 -28,-8 -30,-24Z" fill={cat} stroke={ink} strokeWidth="2.4" />
        <path
          d="M12,-42L12,-58L21,-51C25,-52 30,-52 33,-51L42,-57L42,-42C43,-30 36,-25 27,-25C18,-25 11,-30 12,-42Z"
          fill={cat}
          stroke={ink}
          strokeWidth="2.4"
        />
        <circle cx="22" cy="-41" r="2.6" fill={butter} />
        <circle cx="34" cy="-41" r="2.6" fill={butter} />
        <path d="M26,-35L28,-33L30,-35" fill="none" stroke={paper} strokeWidth="1.6" />
      </g>
    </svg>
  );
}

export default Cat;

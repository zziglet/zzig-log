import { Face, Hand, INK_COLORS, Limb, Line, Person, Shape } from './primitives';

// 원점은 두 발 사이의 바닥이다. 키는 약 190, 머리 중심은 y=-150이다.
export const CHARACTERS = {
  /** 나 */
  me: (
    <Person
      top={INK_COLORS.oat}
      legs="#7d8ca3"
      hair={
        <>
          <Shape
            d="M-33,-133C-41,-170 -21,-194 2,-193C27,-194 41,-170 32,-131C31,-143 29,-150 25,-156C24,-160 22,-163 20,-165C20,-160 19,-157 17,-154C15,-159 13,-163 11,-167C10,-161 8,-157 6,-154C4,-159 3,-163 2,-167C0,-161 -2,-157 -5,-154C-6,-158 -7,-162 -7,-166C-10,-161 -13,-157 -16,-154C-17,-157 -17,-160 -17,-162C-25,-154 -30,-144 -33,-133Z"
            fill={INK_COLORS.hair}
          />
          <Line d="M4,-191C-5,-186 -12,-179 -15,-171M4,-191C0,-184 -3,-179 -4,-173M4,-191C8,-184 10,-179 11,-174M4,-191C14,-186 20,-179 23,-170" width={1.5} />
          <Line d="M-31,-140C-35,-132 -34,-124 -30,-119" width={2.6} stroke={INK_COLORS.hair} />
        </>
      }
      face={
        <>
          <Face mouth="M-5,-137C-2,-131 5,-131 8,-137" />
        </>
      }
      back={
        <>
          <path
            d="M-30,-150C-36,-176 -18,-190 2,-190C22,-190 36,-176 31,-140C30,-130 24,-124 16,-122L-16,-122C-26,-126 -30,-136 -30,-150Z"
            fill={INK_COLORS.hair}
          />
        </>
      }
      arms={
        <>
          <Line d="M-15,-121C-9,-112 9,-112 16,-121" width={2.4} />
          <Line d="M-30,-54C-12,-50 12,-50 30,-54" width={1.8} />
        </>
      }
      front={
        <>
          <Shape d="M-29,-99C-29,-101 -28,-102 -26,-102L22,-102C24,-102 25,-101 25,-99L28,-63L-32,-63Z" fill="#d3d8cc" />
          <Line d="M-12,-90L-19,-83L-12,-76M8,-90L15,-83L8,-76M2,-93L-6,-73" width={2.6} stroke="#5b6439" />
          <Shape d="M-37,-63L33,-63L30,-56L-34,-56Z" fill="#b9c0b0" width={2.4} />
          <Limb d="M-21,-111C-38,-100 -42,-82 -35,-66" fill={INK_COLORS.oat} />
          <Limb d="M21,-111C38,-100 40,-82 31,-66" fill={INK_COLORS.oat} />
          <Hand x={-34} y={-60} />
          <Hand x={30} y={-60} />
          <Shape d="M26,-134C38,-134 42,-124 35,-117C27,-114 21,-122 26,-134Z" fill={INK_COLORS.hair} width={2.4} />
          <Shape d="M24,-121C31,-126 42,-120 40,-110C34,-103 24,-107 24,-121Z" fill={INK_COLORS.hair} width={2.4} />
          <Shape d="M27,-109C35,-113 44,-107 40,-97C34,-91 25,-97 27,-109Z" fill={INK_COLORS.hair} width={2.4} />
          <Shape d="M31,-86C37,-86 42,-84 41,-76C40,-70 37,-66 32,-62C31,-68 28,-78 31,-86Z" fill={INK_COLORS.hair} width={2.2} />
          <Shape
            d="M26,-96C22,-92 24,-87 28,-87C29,-82 35,-82 37,-85C42,-83 46,-88 43,-92C45,-97 40,-101 36,-98C32,-101 27,-100 26,-96Z"
            fill="#b4c39a"
            width={2.2}
          />
          <Line d="M31,-95L32,-88M37,-95L37,-89" width={1.5} />
        </>
      }
    />
  ),
  /** 다시 일을 찾는 사람 */
  jobSeeker: (
    <Person
      top={INK_COLORS.peach}
      legs={INK_COLORS.olive}
      hair={
        <>
          <Shape
            d="M-26,-164A9,9 0 1 1 -22,-170A9,9 0 1 1 -16,-175A9,9 0 1 1 -9,-179A9,9 0 1 1 -0,-180A9,9 0 1 1 9,-179A9,9 0 1 1 16,-175A9,9 0 1 1 22,-170A9,9 0 1 1 26,-164C22,-160 10,-166 0,-164C-12,-166 -22,-160 -26,-152Z"
            fill="#b9b5a8"
          />
        </>
      }
      face={
        <>
          <Face mouth="M-5,-134C-1,-136 4,-136 8,-134" brow="M-14,-160L-6,-162M9,-162L17,-160" />
          <g fill="none" stroke={INK_COLORS.ink} strokeWidth="2">
            <circle cx="-9" cy="-148" r="8" />
            <circle cx="12" cy="-148" r="8" />
            <path d="M-1,-148L4,-148M-17,-149L-26,-152M20,-149L27,-151" />
          </g>
        </>
      }
      front={
        <>
          <Limb d="M-21,-108C-34,-92 -30,-80 -24,-78" fill={INK_COLORS.peach} />
          <Limb d="M21,-108C34,-92 30,-80 24,-78" fill={INK_COLORS.peach} />
          <Shape d="M-27,-100L0,-95L27,-100L27,-62L0,-57L-27,-62Z" fill={INK_COLORS.paper} />
          <Line d="M0,-95L0,-57M-21,-90L-6,-87M-21,-82L-6,-79M-21,-74L-10,-72M6,-87L21,-90M6,-79L21,-82" width={1.7} />
          <path d="M7,-73L20,-76L20,-67L7,-64Z" fill={INK_COLORS.sage} />
          <Hand x={-27} y={-78} />
          <Hand x={27} y={-78} />
        </>
      }
    />
  ),
  /** 쇼핑몰 운영자 */
  shopOwner: (
    <Person
      top={INK_COLORS.paper}
      legs={INK_COLORS.navy}
      hair={
        <>
          <Shape d="M-29,-146C-32,-168 -18,-184 1,-184C20,-184 33,-168 29,-146C24,-160 12,-168 -2,-168C-14,-167 -25,-160 -29,-146Z" fill="#3f4136" />
          <Shape d="M-9,-184C-14,-196 -4,-203 3,-202C13,-202 17,-192 10,-184C4,-182 -3,-182 -9,-184Z" fill="#3f4136" />
        </>
      }
      face={
        <>
          <Face mouth="M-3,-134L7,-135" brow="M-14,-160L-6,-162M9,-162L17,-160" />
        </>
      }
      arms={
        <>
          <Line d="M-15,-119L-15,-104M15,-119L15,-104" width={1.8} />
        </>
      }
      front={
        <>
          <Shape d="M-31,-92L31,-92L31,-54L-31,-54Z" fill="#d2ae7c" />
          <Line d="M-31,-82L31,-82" width={1.6} />
          <path d="M-6,-92L7,-92L7,-72L-6,-72Z" fill={INK_COLORS.paper} stroke={INK_COLORS.ink} strokeWidth="1.8" />
          <Limb d="M-20,-110C-37,-100 -38,-84 -32,-74" fill={INK_COLORS.paper} />
          <Limb d="M20,-110C37,-100 38,-84 32,-74" fill={INK_COLORS.paper} />
          <Hand x={-31} y={-72} />
          <Hand x={31} y={-72} />
        </>
      }
    />
  ),
  /** 졸업을 앞둔 재학생 */
  student: (
    <Person
      top={INK_COLORS.butter}
      legs={INK_COLORS.ink}
      hair={
        <>
          <Shape d="M-30,-154C-31,-176 -17,-187 1,-187C19,-187 31,-176 30,-154C12,-160 -12,-160 -30,-154Z" fill={INK_COLORS.olive} />
          <Line d="M24,-157C36,-160 43,-155 43,-151C36,-150 30,-151 24,-153" width={2.4} fill={INK_COLORS.olive} />
          <Line d="M-28,-150C-31,-143 -30,-136 -27,-133M28,-148C31,-142 30,-137 28,-134" width={4} />
        </>
      }
      face={
        <>
          <Face mouth="M-1,-133a4,4 0 1 0 6,0a4,4 0 1 0 -6,0" brow="M-14,-160L-6,-162M9,-162L17,-160" />
        </>
      }
      back={
        <>
          <Shape d="M-25,-120C-42,-116 -45,-84 -40,-58C-34,-54 -27,-54 -22,-58Z" fill={INK_COLORS.navy} />
        </>
      }
      arms={
        <>
          <Line d="M-13,-121C-18,-104 -18,-88 -14,-74M13,-121C18,-104 18,-88 14,-74" width={2.4} />
        </>
      }
      front={
        <>
          <Shape d="M5,-104C16,-107 25,-107 35,-104L33,-40C33,-24 39,-12 52,-10C46,-1 28,-2 21,-14C13,-28 9,-60 5,-104Z" fill={INK_COLORS.paper} />
          <Line d="M12,-94L28,-95M13,-84L29,-85M14,-74L25,-75M15,-64L29,-65M17,-52L28,-53M19,-40L28,-41" width={1.7} />
          <Line d="M12,-94L15,-90L20,-98" width={2.4} stroke={INK_COLORS.peach} />
          <Limb d="M20,-110C36,-104 38,-96 33,-90" fill={INK_COLORS.butter} />
          <Hand x={33} y={-90} />
          <Limb d="M-20,-110C-28,-90 -8,-82 6,-88" fill={INK_COLORS.butter} />
          <Hand x={8} y={-88} />
        </>
      }
    />
  ),
  /** 동아리 운영진 */
  clubLead: (
    <Person
      top={INK_COLORS.navy}
      legs="#c9b48c"
      hair={
        <>
          <Shape
            d="M-29,-140C-36,-170 -18,-187 2,-186C24,-186 36,-168 29,-140C27,-150 26,-158 20,-164C8,-160 -12,-160 -20,-168C-26,-160 -28,-150 -29,-140Z"
            fill="#7a5238"
          />
        </>
      }
      face={
        <>
          <Face mouth="M-4,-134C0,-137 5,-137 8,-134" brow="M-14,-160L-6,-162M9,-162L17,-160" />
        </>
      }
      arms={
        <>
          <Line d="M-10,-121L0,-92L10,-121" width={2} stroke={INK_COLORS.butter} />
          <path d="M-7,-92L7,-92L7,-76L-7,-76Z" fill={INK_COLORS.paper} stroke={INK_COLORS.ink} strokeWidth="1.8" />
        </>
      }
      front={
        <>
          <Shape d="M-28,-84L26,-84L30,-56L-32,-56Z" fill={INK_COLORS.sage} />
          <Line d="M-32,-55L32,-55" width={4} />
          <circle cx="-2" cy="-70" r="3" fill={INK_COLORS.paper} />
          <Limb d="M-20,-110C-36,-96 -36,-78 -26,-66" fill={INK_COLORS.navy} />
          <Limb d="M20,-110C36,-96 36,-78 26,-66" fill={INK_COLORS.navy} />
          <Hand x={-25} y={-64} />
          <Hand x={25} y={-64} />
        </>
      }
    />
  ),
  /** 책을 읽는 사람 */
  reader: (
    <Person
      top={INK_COLORS.sage}
      legs="#8d6a4c"
      hair={
        <>
          <Line d="M-28,-140C-30,-128 -26,-122 -24,-120" width={2} />
          <Shape
            d="M-27,-118C-38,-130 -34,-188 1,-187C36,-187 40,-130 28,-118C27,-134 28,-150 17,-166C4,-158 -14,-158 -20,-162C-26,-150 -25,-134 -27,-118Z"
            fill="#4a3b31"
          />
        </>
      }
      face={
        <>
          <Face mouth="M-3,-135L7,-135" />
        </>
      }
      front={
        <>
          <Limb d="M21,-110C36,-96 34,-84 24,-78" fill={INK_COLORS.sage} />
          <Limb d="M-21,-110C-36,-96 -34,-84 -24,-78" fill={INK_COLORS.sage} />
          <Shape d="M-24,-96C-15,-102 -6,-100 0,-95C6,-100 15,-102 24,-96L24,-64C15,-69 6,-68 0,-63C-6,-68 -15,-69 -24,-64Z" fill={INK_COLORS.peach} />
          <Line d="M0,-95L0,-63M-17,-88L-7,-87M-17,-80L-7,-79M7,-87L17,-88" width={1.7} />
          <Hand x={-25} y={-76} />
          <Hand x={25} y={-76} />
        </>
      }
    />
  ),
  /** 동네 주민 */
  neighbor: (
    <Person
      top={INK_COLORS.clay}
      legs={INK_COLORS.paper}
      hair={
        <>
          <Shape
            d="M-29,-150C-31,-172 -16,-186 2,-185C20,-186 32,-170 29,-150C25,-160 20,-166 10,-168C-4,-164 -18,-164 -22,-162C-26,-159 -28,-155 -29,-150Z"
            fill={INK_COLORS.ink}
          />
        </>
      }
      face={
        <>
          <Face />
        </>
      }
      front={
        <>
          <Limb d="M20,-110C34,-104 38,-112 36,-122" fill={INK_COLORS.clay} />
          <Shape d="M29,-142L45,-140L42,-114L27,-116Z" fill={INK_COLORS.ink} />
          <Hand x={36} y={-117} />
          <Limb d="M-20,-110C-34,-96 -40,-86 -42,-76" fill={INK_COLORS.clay} />
          <Hand x={-43} y={-74} />
          <Line d="M-44,-72C-56,-56 -62,-46 -70,-40" width={2} />
          <Shape
            d="M-104,-32C-104,-42 -92,-44 -82,-42C-80,-52 -72,-56 -64,-52C-56,-50 -52,-46 -52,-41C-54,-36 -60,-36 -66,-35C-66,-28 -68,-24 -72,-22L-72,0L-78,0L-79,-18L-96,-18L-98,0L-104,0Z"
            fill={INK_COLORS.paper}
          />
          <Line d="M-76,-52C-82,-50 -82,-42 -78,-38" width={2.6} />
          <Line d="M-104,-34C-112,-38 -114,-46 -110,-52" width={3} />
          <circle cx="-63" cy="-46" r="2.2" fill={INK_COLORS.ink} />
          <circle cx="-52" cy="-42" r="2.8" fill={INK_COLORS.ink} />
        </>
      }
    />
  ),
  /** 축제 주점 운영진 */
  boothStaff: (
    <Person
      top={INK_COLORS.paper}
      legs={INK_COLORS.ink}
      hair={
        <>
          <Shape
            d="M-29,-146C-34,-170 -16,-186 2,-186C22,-186 34,-170 29,-146C25,-156 20,-160 12,-162C0,-158 -14,-159 -20,-161C-25,-157 -28,-152 -29,-146Z"
            fill="#6b4a35"
          />
          <path d="M-30,-158C-14,-170 14,-170 30,-158L29,-166C14,-178 -14,-178 -29,-166Z" fill={INK_COLORS.butter} stroke={INK_COLORS.ink} strokeWidth="2.2" />
        </>
      }
      face={
        <>
          <Face mouth="M-3,-133C0,-137 5,-137 8,-133" brow="M-14,-160L-6,-162M9,-162L17,-160" />
        </>
      }
      arms={
        <>
          <Shape d="M-17,-106L17,-106L23,-48C8,-45 -8,-45 -23,-48Z" fill={INK_COLORS.olive} />
          <Line d="M-17,-106L-15,-121M17,-106L15,-121M-10,-78L10,-78L9,-64L-9,-64Z" width={2} />
        </>
      }
      front={
        <>
          <Limb d="M-20,-110C-36,-104 -44,-108 -46,-120" fill={INK_COLORS.paper} />
          <Shape d="M-74,-124C-60,-120 -34,-120 -20,-124L-22,-129C-36,-126 -58,-126 -72,-129Z" fill={INK_COLORS.peach} />
          <Shape d="M-66,-150L-52,-150L-54,-128L-64,-128Z" fill={INK_COLORS.paper} />
          <Shape d="M-44,-150L-30,-150L-32,-128L-42,-128Z" fill={INK_COLORS.paper} />
          <Line d="M-66,-143C-61,-146 -57,-140 -52,-143M-44,-143C-39,-146 -35,-140 -30,-143" width={2} />
          <Hand x={-46} y={-119} />
          <Limb d="M20,-110C34,-100 38,-88 38,-78" fill={INK_COLORS.paper} />
          <Hand x={38} y={-76} />
          <Shape d="M32,-74L52,-78L58,-38L52,-41L48,-36L43,-39L38,-34Z" fill={INK_COLORS.paper} />
          <Line d="M38,-66L49,-68M39,-58L51,-60M41,-50L49,-51" width={1.7} />
        </>
      }
    />
  ),
};

export type CharacterName = keyof typeof CHARACTERS;

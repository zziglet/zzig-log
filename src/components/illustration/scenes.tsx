import { ReactNode } from 'react';
import { CharacterName } from './characters';

/** 인물 뒤에 놓이는 배경. 좌표계는 characters.tsx와 같다. */
export const SCENES: Partial<Record<CharacterName, ReactNode>> = {
  /** 취업 지원 센터와 나무 */
  jobSeeker: (
    <>
      <path d="M60,0L60,-150L190,-150L190,0Z" fill="#cbd3b1" />
      <path
        d="M60,0L60,-150L190,-150L190,0M52,-150L198,-150M76,-130L104,-130L104,-104L76,-104ZM116,-130L144,-130L144,-104L116,-104ZM156,-130L178,-130L178,-104L156,-104ZM76,-88L104,-88L104,-62L76,-62ZM116,-88L144,-88L144,-62L116,-62ZM156,-88L178,-88L178,-62L156,-62ZM112,0L112,-42L140,-42L140,0"
        fill="none"
        stroke="#7f8a62"
        strokeWidth="2"
      />
      <path d="M226,-58C206,-66 206,-104 230,-112C250,-122 272,-104 266,-84C268,-64 246,-52 226,-58Z" fill="#b9c398" />
      <path d="M236,0L236,-66M236,-34L248,-48" fill="none" stroke="#7f8a62" strokeWidth="2" />
    </>
  ),
  /** 상품 상자와 영상 화면 */
  shopOwner: (
    <>
      <path d="M62,0L62,-46L124,-46L124,0Z" fill="#e2d2a9" />
      <path d="M76,-46L76,-84L130,-84L130,-46Z" fill="#d8c494" />
      <path d="M134,0L134,-58L190,-58L190,0Z" fill="#e2d2a9" />
      <path
        d="M62,0L62,-46L124,-46L124,0M76,-46L76,-84L130,-84L130,-46M134,0L134,-58L190,-58L190,0M92,-46L92,-34M104,-84L104,-72M162,-58L162,-46"
        fill="none"
        stroke="#7f8a62"
        strokeWidth="2"
      />
      <path d="M206,-150L320,-150L320,-78L206,-78Z" fill="#cbd3b1" />
      <path
        d="M206,-150L320,-150L320,-78L206,-78ZM263,-78L263,0M240,0L286,0M254,-130L254,-98L281,-114ZM216,-86L310,-86"
        fill="none"
        stroke="#7f8a62"
        strokeWidth="2"
      />
    </>
  ),
  /** 시계탑이 있는 학교 */
  student: (
    <>
      <path d="M70,0L70,-104L290,-104L290,0Z" fill="#cbd3b1" />
      <path d="M148,-104L148,-160L212,-160L212,-104Z" fill="#d7dec0" />
      <path
        d="M70,0L70,-104L290,-104L290,0M148,-104L148,-160L180,-182L212,-160L212,-104M180,-182L180,-200L198,-194L180,-188M166,0L166,-40C166,-54 194,-54 194,-40L194,0M88,-82L104,-82L104,-58L88,-58ZM118,-82L134,-82L134,-58L118,-58ZM226,-82L242,-82L242,-58L226,-58ZM256,-82L272,-82L272,-58L256,-58Z"
        fill="none"
        stroke="#7f8a62"
        strokeWidth="2"
      />
      <circle cx="180" cy="-136" r="14" fill="#fbf8ec" stroke="#7f8a62" strokeWidth="2" />
      <path d="M180,-136L180,-145M180,-136L187,-133" fill="none" stroke="#7f8a62" strokeWidth="2" />
    </>
  ),
  /** 메일이 뜬 게시판 */
  clubLead: (
    <>
      <path d="M80,-160L260,-160L260,-62L80,-62Z" fill="#edf0dc" />
      <path
        d="M80,-160L260,-160L260,-62L80,-62ZM110,-62L98,0M230,-62L242,0M98,-140L176,-140M98,-124L160,-124M98,-108L170,-108M98,-92L150,-92"
        fill="none"
        stroke="#7f8a62"
        strokeWidth="2"
      />
      <path d="M192,-142L244,-142L244,-104L192,-104Z" fill="#e6cd86" />
      <path d="M192,-142L244,-142L244,-104L192,-104ZM192,-142L218,-120L244,-142" fill="none" stroke="#7f8a62" strokeWidth="2" />
    </>
  ),
  /** 쌓인 책과 스탠드 */
  reader: (
    <>
      <path d="M70,0L70,-18L190,-18L190,0Z" fill="#dba07e" />
      <path d="M82,-18L82,-34L176,-34L176,-18Z" fill="#e6cd86" />
      <path d="M76,-34L76,-52L184,-52L184,-34Z" fill="#b9c398" />
      <path d="M90,-52L90,-66L168,-66L168,-52Z" fill="#cbd3b1" />
      <path
        d="M70,0L70,-18L190,-18L190,0M82,-18L82,-34L176,-34L176,-18M76,-34L76,-52L184,-52L184,-34M90,-52L90,-66L168,-66L168,-52M90,-14L90,-4M160,-30L160,-22"
        fill="none"
        stroke="#7f8a62"
        strokeWidth="2"
      />
      <path d="M250,0L250,-150C250,-170 226,-172 216,-160M232,0L268,0" fill="none" stroke="#7f8a62" strokeWidth="2" />
      <path d="M196,-134L236,-134L226,-164L206,-164Z" fill="#e6cd86" />
      <path d="M196,-134L236,-134L226,-164L206,-164Z" fill="none" stroke="#7f8a62" strokeWidth="2" />
    </>
  ),
  /** 산과 동네 집 */
  neighbor: (
    <>
      <path d="M40,0C70,-60 100,-150 140,-156C176,-158 190,-108 214,-100C240,-120 262,-120 340,0Z" fill="#c3cda5" />
      <path
        d="M40,0C70,-60 100,-150 140,-156C176,-158 190,-108 214,-100C240,-120 262,-120 340,0M124,-138L136,-126L146,-138L158,-128"
        fill="none"
        stroke="#7f8a62"
        strokeWidth="2"
      />
      <path d="M196,0L196,-44L252,-44L252,0Z" fill="#f1ead2" />
      <path d="M188,-44L224,-74L260,-44Z" fill="#dba07e" />
      <path d="M196,0L196,-44M252,-44L252,0M188,-44L224,-74L260,-44ZM216,0L216,-24L232,-24L232,0" fill="none" stroke="#7f8a62" strokeWidth="2" />
    </>
  ),
  /** 축제 주점 천막과 전구 */
  boothStaff: (
    <>
      <path d="M60,-100L170,-150L280,-100L280,-86L60,-86Z" fill="#dba07e" />
      <path d="M97,-117L133,-133L126,-86L96,-86ZM170,-150L207,-133L214,-86L170,-86ZM244,-117L280,-100L280,-86L250,-86Z" fill="#f1ead2" />
      <path
        d="M60,-100L170,-150L280,-100L280,-86L60,-86ZM74,-86L74,0M266,-86L266,0M110,0L118,-36M222,0L214,-36M100,-38L232,-38"
        fill="none"
        stroke="#7f8a62"
        strokeWidth="2"
      />
      <path d="M-150,-176C-90,-140 0,-196 60,-204C140,-214 200,-170 300,-190" fill="none" stroke="#7f8a62" strokeWidth="2" />
      <path d="M-108,-162l-5,9a6,6 0 1 0 10,0z" fill="#e6cd86" stroke="#7f8a62" strokeWidth="1.6" />
      <path d="M-52,-170l-5,9a6,6 0 1 0 10,0z" fill="#e6cd86" stroke="#7f8a62" strokeWidth="1.6" />
      <path d="M4,-190l-5,9a6,6 0 1 0 10,0z" fill="#e6cd86" stroke="#7f8a62" strokeWidth="1.6" />
      <path d="M62,-204l-5,9a6,6 0 1 0 10,0z" fill="#e6cd86" stroke="#7f8a62" strokeWidth="1.6" />
      <path d="M120,-204l-5,9a6,6 0 1 0 10,0z" fill="#e6cd86" stroke="#7f8a62" strokeWidth="1.6" />
      <path d="M180,-194l-5,9a6,6 0 1 0 10,0z" fill="#e6cd86" stroke="#7f8a62" strokeWidth="1.6" />
      <path d="M240,-188l-5,9a6,6 0 1 0 10,0z" fill="#e6cd86" stroke="#7f8a62" strokeWidth="1.6" />
    </>
  ),
};

const BREAKPOINT_MD = 1024; // Desktop breakpoint
const BREAKPOINT_SM = 768; // Tablet breakpoint

export const theme = {
  media: {
    // Mobile first: styles outside media queries are for mobile (<= 767px)
    // Tablet (768px <= screen <= 1023px)
    tablet: `@media (min-width: ${BREAKPOINT_SM}px) and (max-width: ${BREAKPOINT_MD - 1}px)`,
    // Desktop (screen >= 1024px)
    desktop: `@media (min-width: ${BREAKPOINT_MD}px)`,
    // Mobile (screen <= 767px)
    mobile: `@media (max-width: ${BREAKPOINT_SM - 1}px)`,
    // 가로로 눕힌 휴대폰까지. 홈처럼 휴대폰 화면을 따로 만든 곳에서 쓴다.
    phone: `@media (max-width: ${BREAKPOINT_SM - 1}px), (max-height: 519px)`,
    notPhone: `@media (min-width: ${BREAKPOINT_SM}px) and (min-height: 520px)`,
  },
  layout: {
    // 내비게이션, 본문 그리드, 푸터가 공유하는 최대 너비
    containerMaxWidth: '1200px',
    // 상세 본문 이미지의 최대 너비
    contentMaxWidth: '800px',
    // 화면 좌우 여백
    gutter: { mobile: '16px', tablet: '24px', desktop: '40px' },
    navBarHeight: { mobile: '72px', tablet: '72px', desktop: '72px' },
  },
  // 페이지 전체에서 겹치는 요소의 순서. 뒤로 갈수록 위에 표시된다.
  zIndex: {
    navBar: 1000,
    toast: 9999,
  },
  // 제목과 말풍선에 쓰는 손글씨. 자간이 넓은 폰트라 좁혀서 쓴다.
  handwriting: `
    font-family: var(--font-hand-site), var(--font-hand), var(--font-suit), sans-serif;
    font-weight: 700;
    letter-spacing: -0.07em;
    word-spacing: -0.12em;
  `,
  // 펜으로 두른 듯한 사진 테두리
  inkFrame: `
    border: 2.5px solid var(--ink);
    border-radius: 9px 12px 8px 13px / 12px 8px 13px 9px;
  `,
  colors: {
    ink: 'var(--ink)',
    moss: 'var(--moss)',
    olive: 'var(--olive)',
    butter: 'var(--butter)',
    paper: 'var(--paper)',
    sky: 'var(--sky)',
    rule: 'var(--rule)',
    border: {
      light: 'var(--border--light)',
      medium: 'var(--border--medium)',
    },
    background: {
      base: 'var(--background--base)',
      layer1: 'var(--background--layer_1)',
    },
  },
  textSizes: {
    body: {
      sm: 'var(--body--sm)',
    },
  },
  effects: {
    shadow: 'var(--shadow)',
  },
};

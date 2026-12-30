import { Gaegu } from 'next/font/google';
import localFont from 'next/font/local';

/** 한 굵기가 170KB쯤이고 모두 미리 받으므로 화면에서 쓰는 두 굵기만 둔다. 300·500은 400, 600은 700으로 보인다. */
export const suit = localFont({
  src: [
    { path: '../../public/fonts/suit/SUIT-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/suit/SUIT-Bold.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-suit',
});

/**
 * 코드에 적힌 문구의 글자만 담은 손글씨. 제목이 바로 보이도록 미리 받는다.
 * 문구를 바꿔 여기에 없는 글자가 생기면 그 글자만 아래 gaegu에서 받으므로 화면은 깨지지 않는다.
 * 다시 만들 때는 fonttools의 pyftsubset으로 Gaegu-Bold.ttf에서 필요한 글자를 뽑는다.
 */
export const handSite = localFont({
  src: '../../public/fonts/gaegu/Gaegu-Bold-site.woff2',
  weight: '700',
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-hand-site',
});

/** Notion 제목처럼 미리 알 수 없는 글자용. 한글이 여러 파일로 나뉘어 쓰인 글자만 받는다. */
export const gaegu = Gaegu({
  weight: '700',
  display: 'swap',
  preload: false,
  variable: '--font-hand',
});

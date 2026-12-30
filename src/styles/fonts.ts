import { Gaegu } from 'next/font/google';
import localFont from 'next/font/local';

export const suit = localFont({
  src: [
    {
      path: '../../public/fonts/suit/SUIT-Thin.woff2',
      weight: '100',
      style: 'normal',
    },
    {
      path: '../../public/fonts/suit/SUIT-ExtraLight.woff2',
      weight: '200',
      style: 'normal',
    },
    {
      path: '../../public/fonts/suit/SUIT-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../../public/fonts/suit/SUIT-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/suit/SUIT-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/suit/SUIT-SemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../public/fonts/suit/SUIT-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../../public/fonts/suit/SUIT-ExtraBold.woff2',
      weight: '800',
      style: 'normal',
    },
    {
      path: '../../public/fonts/suit/SUIT-Heavy.woff2',
      weight: '900',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-suit',
});

/** 빌드할 때 내려받아 사이트에서 직접 제공한다. 한글은 여러 파일로 나뉘어 쓰인 글자만 받으므로 preload하지 않는다. */
export const gaegu = Gaegu({
  weight: '700',
  display: 'swap',
  preload: false,
  variable: '--font-hand',
});

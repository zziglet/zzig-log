import type { Metadata } from 'next';
import { gaegu, handSite, suit } from '@/styles/fonts';
import '@/styles/globals.css';
import { EmotionThemeProvider } from '@/components/providers/EmotionThemeProvider';
import { AppLayout } from '@/components/common/layout/AppLayout';
import { BASE_URL, SITE_DESCRIPTION, SITE_NAME } from '@/constants';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${suit.variable} ${handSite.variable} ${gaegu.variable}`}>
      <head>
        <link rel="icon" href="/icons/icon_logo.svg" type="image/svg+xml" />
      </head>
      <body>
        <EmotionThemeProvider>
          <AppLayout>{children}</AppLayout>
        </EmotionThemeProvider>
      </body>
    </html>
  );
}

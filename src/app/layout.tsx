import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';

import { Footer } from '@/components/Footer/Footer';
import { Header } from '@/components/Header/Header';

import { siteOrigin } from './site';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: 'OneByWants',
    template: '%s | OneByWants',
  },
  description: 'OneByWants builds photo privacy tools and APIs for working with data on the web.',
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ko">
      <body className={plusJakartaSans.variable}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import { DM_Sans, Fraunces } from 'next/font/google';
import SmoothScroll from '@/components/layout/SmoothScroll';
import { SITE } from '@/data/site';
import '@/styles/globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-fraunces',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata = {
  title: `${SITE.name} | ${SITE.tagline}`,
  description: SITE.description,
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#14110F',
};

export default function RootLayout({ children }) {
  return (
    // Lenis and the preloader toggle classes on <html>, so hydration warnings are suppressed here.
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

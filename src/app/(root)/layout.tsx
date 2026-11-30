import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { fontVariables } from '@/lib/fonts';
import { ROBOTS } from '@/lib/metadata';

export const viewport: Viewport = { themeColor: '#0a0c0b', colorScheme: 'dark', width: 'device-width', initialScale: 1 };

export const metadata: Metadata = {
  title: 'IYC Demo Center · مركز عروض IYC',
  description: 'Choose a language · اختر اللغة',
  robots: ROBOTS,
  referrer: 'no-referrer',
};

export default function RootChooserLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}

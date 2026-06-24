import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: 'Countdown - Juramento Presidencial Per&uacute; 2026',
  description:
    'Cuenta regresiva para el juramento presidencial del Per&uacute; - 28 de julio de 2026',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} antialiased`}
    >
      <GoogleAnalytics gaId="G-2CQKHTG2YW" />
      <body
        className="min-h-full font-[family-name:var(--font-space-grotesk)]"
      >
        {children}
      </body>
    </html>
  );
}

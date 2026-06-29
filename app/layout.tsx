import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import Script from 'next/script';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.doomperu.com';

export const metadata: Metadata = {
  title:
    'Doom Perú - Juramento Presidencial 2026 | Cuenta Regresiva y Noticias',
  description:
    'Seguimiento completo del Juramento Presidencial del Perú 2026. Cuenta regresiva en tiempo real, noticias sobre las elecciones, proceso electoral y cronograma oficial.',
  keywords: [
    'juramento presidencial 2026',
    'elecciones peru 2026',
    'cuenta regresiva presidencial peru',
    'peru presidential inauguration',
    'juramento presidencial peru',
    'elecciones generales peru 2026',
    'presidente peru 2026',
    'ceremonia juramento presidencial',
  ],
  authors: [{ name: 'Doom Perú' }],
  creator: 'Doom Perú',
  publisher: 'Doom Perú',
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    url: SITE_URL,
    siteName: 'Doom Perú',
    title: 'Doom Perú - Juramento Presidencial 2026',
    description:
      'Cuenta regresiva y noticias del Juramento Presidencial del Perú 2026.',
    images: [
      {
        url: '/images/og-banner.png',
        width: 1024,
        height: 512,
        alt: 'Doom Perú - Juramento Presidencial 2026',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Doom Perú - Juramento Presidencial 2026',
    description:
      'Cuenta regresiva y noticias del Juramento Presidencial del Perú 2026.',
    images: ['/images/og-banner.png'],
  },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Doom Perú',
  url: SITE_URL,
  description: 'Seguimiento del Juramento Presidencial del Perú 2026',
  inLanguage: 'es',
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Doom Perú',
  url: SITE_URL,
  description: 'Seguimiento del Juramento Presidencial del Perú 2026',
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'doomperu.comms.inbox@pm.me',
    contactType: 'customer service',
  },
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
      <Script
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5408741906258224"
        strategy="afterInteractive"
        crossOrigin="anonymous"
      />
      <body
        className="min-h-full font-[family-name:var(--font-space-grotesk)]"
      >
        <Navbar />
        <Script
          id="website-schema"
          type="application/ld+json"
          strategy="afterInteractive"
        >
          {JSON.stringify(websiteSchema)}
        </Script>
        <Script
          id="org-schema"
          type="application/ld+json"
          strategy="afterInteractive"
        >
          {JSON.stringify(orgSchema)}
        </Script>
        {children}
        <Footer />
      </body>
    </html>
  );
}

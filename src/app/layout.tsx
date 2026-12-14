import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileQuoteBar from '@/components/layout/MobileQuoteBar';
import Analytics from '@/components/layout/Analytics';
import MotionRoot from '@/components/ui/MotionRoot';
import JsonLd from '@/components/ui/JsonLd';
import { SITE_URL, business } from '@/lib/site';
import { organizationSchema, websiteSchema } from '@/lib/schema';

// Fonts are self-hosted (no request to Google), with font-display: swap.
const inter = localFont({ src: '../fonts/inter-var.woff2', variable: '--font-inter', display: 'swap', weight: '100 900' });
const display = localFont({ src: '../fonts/bricolage-var.woff2', variable: '--font-display', display: 'swap', weight: '200 800' });

// Defaults only. Every page sets its own title, description, canonical and social tags with pageMetadata().
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: business.name,
  authors: [{ name: business.name, url: SITE_URL }],
  creator: business.name,
  publisher: business.name,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  verification: { google: business.googleSiteVerification },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#0B0B0B',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${display.variable}`}>
      <body className="font-sans">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileQuoteBar />
        <MotionRoot />
        <Analytics />
      </body>
    </html>
  );
}

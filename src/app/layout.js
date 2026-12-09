import localFont from 'next/font/local';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/chrome.css';
import '@/styles/sections.css';
import '@/styles/pages.css';

// Font 1: the logo font (Berkshire Swash, confirmed in the source CSS). Font 2: Lato (source body font).
const display = localFont({ src: '../fonts/berkshire-swash-400.woff2', weight: '400', variable: '--font-display', display: 'swap' });
const body = localFont({
  src: [
    { path: '../fonts/lato-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/lato-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://sangspa.com'),
  title: { default: 'SangSpa Ubud | Authentic Balinese Massage & Organic Healing Retreats', template: '%s | Sang Spa Ubud' },
  description:
    'Experience authentic tranquility at SangSpa Ubud. Discover our "Farm to Spa" organic treatments, Traditional Balinese Massage, and the signature Eat Pray Love package. Book your sanctuary in the heart of Bali today.',
  openGraph: { type: 'website', siteName: 'Sang Spa', images: ['/img/hero-poster-1920.webp'] },
};

export const viewport = { themeColor: '#f2efe5', viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <Motion />
      </body>
    </html>
  );
}

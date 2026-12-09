/** @type {import('next').NextConfig} */
const SEO_TO_UBUD = [
  'body-massage-near-me-professional-relaxation-at-sang-spa-ubud', 'sang-spa-authentic-balinese-spa-experience-in-ubud', 'trusted-massage-center-in-ubud',
  'body-massage-professional-full-body-relaxation-at-sang-spa', 'best-traditional-massage-sang-spa-ubud', 'traditional-massage-authentic-balinese-healing-at-sang-spa',
  'full-body-massage-near-me-complete-relaxation-at-sang-spa', 'massage-centre-near-me-trusted-massage-center-in-ubud', 'the-benefits-of-regular-spa-visits-health-wellness-and-self-care',
  'treatments', 'ubud', 'preparing-full-day-spa',
];
const SEO_TO_UBUD_MENU = ['couples-retreat-romantic-spa', 'floral-bath-benefits', 'benefits-warm-stone-massage', 'balinese-boreh-spice-ritual'];
const SEO_TO_RETREAT = ['sound-healing-nature-frequency', 'digital-detox-bali-spa'];
const SEO_TO_ABOUT = ['ubud-sanctuary-serenity', 'sang-spa-manifesto', 'sustainability-green-promise', 'farm-to-spa-organic-ingredients', 'authentic-balinese-wellness-philosophy'];
const POSTS_TO_BLOG = [
  'spa-massage-a-complete-relaxation-experience-at-sang-spa', 'terapkan-sentuhan-lebih-buat-kecantikan-kulit-ungkap-rahasia-langkah-massage-wajah',
  'best-massage-near-me-why-sang-spa-is-highly-recommended-in-ubud', 'tips-dari-sang-spa-cara-merawat-wajah-agar-awet-muda', 'bringing-bali-home-souvenirs',
  'spirit-of-gratitude-canang-sari', 'post-trek-recovery-mount-batur', 'best-spa-in-ubud-how-to-choose-the-right-spa-experience',
];
const KEPT_POSTS = [
  'why-ubud-is-the-perfect-place-for-a-spa-and-wellness-experience-in-bali', 'what-makes-traditional-balinese-massage-in-ubud-so-unique',
  'best-balinese-massage-in-ubud-what-makes-it-truly-authentic', 'the-benefits-of-balinese-massage-why-its-more-than-just-relaxation-2',
  'how-spa-and-relaxation-can-support-better-sleep-quality-naturally',
];
const r = (source, destination) => ({ source, destination, permanent: true });

const nextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  // Long browser/CDN caching so repeat visits don't re-request assets (rename a file when it changes).
  async headers() {
    const year = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
    return [
      { source: '/img/:path*', headers: year },
      { source: '/video/:path*', headers: year },
      { source: '/icon.png', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }] },
    ];
  },
  async redirects() {
    return [
      r('/sang-spa-yoga', '/sang-spa-ubud'), r('/sang-spa-yoga/:path*', '/sang-spa-ubud'), r('/sang-spa-yoga-treatment-ubud', '/sang-spa-ubud'),
      r('/sang-spa-ubud/:path+', '/sang-spa-ubud'), r('/ubud/treament-ubud', '/sang-spa-ubud#menu'),
      r('/tropical', '/sang-spa-tropical'), r('/tropical/:path*', '/sang-spa-tropical#menu'),
      r('/contact', '/reserve'), r('/contacto', '/reserve'), r('/thank-you', '/reserve'), r('/my-bookings', '/reserve'),
      r('/my-account', '/'), r('/cancel-payment', '/'), r('/appointment-cancellation-confirmation', '/'), r('/author', '/'), r('/author/:path*', '/'),
      r('/category/:path*', '/blog'),
      ...SEO_TO_UBUD.map((s) => r(`/${s}`, '/sang-spa-ubud')),
      ...SEO_TO_UBUD_MENU.map((s) => r(`/${s}`, '/sang-spa-ubud#menu')),
      ...SEO_TO_RETREAT.map((s) => r(`/${s}`, '/healing-retreat')),
      ...SEO_TO_ABOUT.map((s) => r(`/${s}`, '/about-us')),
      ...POSTS_TO_BLOG.map((s) => r(`/${s}`, '/blog')),
      ...KEPT_POSTS.map((s) => r(`/${s}`, `/blog/${s}`)),
    ];
  },
};
export default nextConfig;

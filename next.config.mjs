// Content Security Policy: the browser only runs code and loads files from our own site and the few
// services we use (Google Analytics, Cloudflare Turnstile captcha). Blocks injected scripts and framing.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self' data:",
  "media-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://challenges.cloudflare.com",
  "frame-src https://challenges.cloudflare.com",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');
const isProd = process.env.NODE_ENV === 'production';

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Inlines the critical CSS into each page so text paints sooner (better LCP).
  experimental: { optimizeCss: true },
  reactStrictMode: true,
  images: {
    // next/image serves AVIF first, then WebP, to every browser that supports them.
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600],
    imageSizes: [64, 96, 128, 200, 256, 320, 400],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
          // The dev server needs eval for hot reload, so the CSP is only sent in production.
          ...(isProd ? [{ key: 'Content-Security-Policy', value: csp }] : []),
        ],
      },
      {
        // Long cache for photos, videos and fonts (file names change when the file changes).
        // The form API is never cached or indexed.
        source: '/api/:path*',
        headers: [
          { key: 'Cache-Control', value: 'no-store' },
          { key: 'X-Robots-Tag', value: 'noindex' },
        ],
      },
      {
        source: '/assets/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }],
      },
    ];
  },
  async redirects() {
    // Old URLs that must keep their rankings. Every redirect is a single 301 hop (no chains).
    // The live site only ever had /, /embroidery-patch and /services, and all three still exist.
    return [
      { source: '/home', destination: '/', statusCode: 301 },
      { source: '/3d-patch-preview', destination: '/embroidery-patch', statusCode: 301 },
      { source: '/assets/review/r2.mp4', destination: '/assets/review/r1.mp4', statusCode: 301 },
      { source: '/blog/best-custom-patch-companies-usa', destination: '/blog/best-custom-patch-makers-usa', statusCode: 301 },
      { source: '/blog/best-embroidery-digitizing-services', destination: '/blog/best-embroidery-digitizing-services-uk', statusCode: 301 },
      { source: '/blog/best-website-designers-for-print-shops', destination: '/blog/best-website-designers-print-shops-texas', statusCode: 301 },
      { source: '/custom-patches', destination: '/embroidery-patch', statusCode: 301 },
      { source: '/contact-us', destination: '/contact', statusCode: 301 },
      { source: '/digitizing', destination: '/embroidery-digitizing', statusCode: 301 },
      { source: '/vector-art', destination: '/vector-art-services', statusCode: 301 },
    ];
  },
};

export default nextConfig;

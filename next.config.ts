import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://va.vercel-scripts.com" +
    (process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://cdn.sanity.io",
  "font-src 'self' data:",
  "connect-src 'self' https://*.sanity.io wss://*.sanity.io https://challenges.cloudflare.com https://vitals.vercel-insights.com" +
    (process.env.NODE_ENV === 'development' ? ' ws://localhost:*' : ''),
  "frame-src 'self' https://challenges.cloudflare.com",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');
const config: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/services', destination: '/en/contact', statusCode: 301 },
      ...[
        'about',
        'projects',
        'contact',
        'blog',
        'now',
        'uses',
        'technologies',
        'newsletter',
      ].map((path) => ({
        source: `/${path}`,
        destination: `/en/${path}`,
        statusCode: 301,
      })),
      { source: '/blog/:slug', destination: '/en/blog/:slug', statusCode: 301 },
      {
        source: '/projects/:slug',
        destination: '/en/projects/:slug',
        statusCode: 301,
      },
    ];
  },
};
export default createNextIntlPlugin('./lib/i18n/request.ts')(config);

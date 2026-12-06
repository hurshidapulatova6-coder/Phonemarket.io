import createNextIntlPlugin from 'next-intl/plugin';
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');
const dev = process.env.NODE_ENV !== 'production';
const csp = [
  "default-src 'self'", `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`, "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.supabase.co", "font-src 'self' data:", "connect-src 'self' https://*.supabase.co wss://*.supabase.co",
  "object-src 'none'", "base-uri 'self'", "frame-ancestors 'none'",
].join('; ');
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ['image/avif', 'image/webp'], remotePatterns: [{ protocol: 'https', hostname: '**.supabase.co' }] },
  poweredByHeader: false,
  async headers() {
    return [{ source: '/(.*)', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(self)' },
      ...(dev ? [] : [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' }]),
      // CSP пока в режиме отчёта: после проверки на реальном сайте (в т.ч. платёжной страницы) замените на Content-Security-Policy
      { key: 'Content-Security-Policy-Report-Only', value: csp },
    ] }];
  },
};
export default withNextIntl(nextConfig);

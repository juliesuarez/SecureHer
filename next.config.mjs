/** @type {import('next').NextConfig} */

// Security headers applied to every response. A Content-Security-Policy is the
// single highest-value defense against XSS — critical for a safety tool where
// users paste untrusted incident text.
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // Next.js hydration uses inline bootstrap scripts, and dev mode (React
      // Refresh) needs eval. For a hardened production build, switch to a
      // nonce-based CSP (middleware) and drop 'unsafe-inline'/'unsafe-eval'.
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      // Next.js needs inline styles; tighten further once you extract them.
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      // Allow the browser to talk to your Supabase project only.
      "connect-src 'self' https://*.supabase.co",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;

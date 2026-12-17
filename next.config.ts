import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://www.googletagmanager.com https://www.clarity.ms",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://*.upstash.io https://api.resend.com https://www.google-analytics.com https://region1.google-analytics.com https://*.clarity.ms https://challenges.cloudflare.com",
      "frame-src 'self' https://challenges.cloudflare.com https://www.google.com https://maps.google.com",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // www → apex: configure in Vercel Domains (canonical host = apex).
  async redirects() {
    const areas = [
      "malviya-nagar",
      "vaishali-nagar",
      "c-scheme",
      "mansarovar",
      "raja-park",
      "tonk-road",
      "mi-road",
      "sitapura",
      "vki-area",
      "jagatpura",
      "pratap-nagar",
      "vidhyadhar-nagar",
      "jhotwara",
      "sanganer",
      "mahindra-world-city",
    ];
    const retiredWork = [
      "diksha-education",
      "shree-gajanan-caterers",
      "pravah",
      "brand-social-media-creatives",
      "aanjaneya-technology-website",
    ];
    return [
      ...areas.flatMap((area) => [
        {
          source: `/website-development-${area}-jaipur`,
          destination: "/jaipur",
          statusCode: 301,
        },
        {
          source: `/seo-services-${area}-jaipur`,
          destination: "/jaipur",
          statusCode: 301,
        },
      ]),
      ...retiredWork.map((slug) => ({
        source: `/work/${slug}`,
        destination: "/work",
        statusCode: 301,
      })),
      {
        source: "/free-website-audit",
        destination: "/audit",
        statusCode: 301,
      },
      {
        source: "/locations/jaipur",
        destination: "/jaipur",
        statusCode: 301,
      },
      {
        source: "/privacy",
        destination: "/privacy-policy",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;

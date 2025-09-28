/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Enables SWC compiler optimizations
  swcMinify: true,

  // Environment variable exposure
  env: {
    NEXT_PUBLIC_APP_NAME: "CryptoSpaceWeb",
    NEXT_PUBLIC_AUTHOR: "Gregg Leidy Jr. (ZIG ZAG / GLJ)"
  },

  // Custom page extensions (JS + JSX only, no TS since you dropped it)
  pageExtensions: ["js", "jsx"],

  // Future-proof: allow experimental features if needed
  experimental: {
    esmExternals: "loose"
  },

  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN"
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff"
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin"
          }
        ]
      }
    ];
  }
};

module.exports = nextConfig;

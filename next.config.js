// next.config.js
/** 
 * Troupe CryptoSpace Web – Next.js Configuration
 * Maxxed-out, production-grade config for all foreseeable future upgrades.
 * Led by ZIG ZAG (Gregg Leidy Jr., GLJ)
 */

const isProd = process.env.NODE_ENV === 'production'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Strict React rendering and error-checking for reliability
  reactStrictMode: true,
  // Minify for speed & efficiency
  swcMinify: true,

  // Custom image domains & formats (expand as you grow!)
  images: {
    domains: [
      'images.unsplash.com',
      'ipfs.io',
      'cdn.troupeinc.com',
      'assets.troupeinc.com',
      'pbs.twimg.com',
      'avatars.githubusercontent.com',
      // Add more as needed
    ],
    formats: ['image/avif', 'image/webp'],
    dangerouslyAllowSVG: false, // Always use for security!
    deviceSizes: [320, 420, 768, 1024, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 128, 256, 384]
  },

  // Environment variable passthrough for runtime configs
  env: {
    NEXT_PUBLIC_SITE_NAME: 'Troupe CryptoSpace',
    NEXT_PUBLIC_BASE_URL: isProd
      ? 'https://troupeinc.com'
      : 'http://localhost:3000',
    // Add more project-wide env vars as needed!
  },

  // Security headers for *ALL* routes (modify as needed)
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'geolocation=(), microphone=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          // Add more as needed for compliance
        ],
      },
    ]
  },

  // URL rewrites: For proxying APIs, subdomains, or microservices (expand as needed)
  async rewrites() {
    return [
      // Example: Proxy API requests to a microservice
      {
        source: '/api/cryptodata/:path*',
        destination: 'https://api.troupecrypto.com/:path*', // Update to your actual microservice domain!
      },
      // Add more rewrites for each microservice, sub-app, or partner integration!
    ]
  },

  // Redirects: for old URLs, SEO, or changing structure without breaking links
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      // Add more for legacy support or SEO!
    ]
  },

  // Internationalization (i18n) – ready to turn on for multi-language support
  // i18n: {
  //   locales: ['en', 'es', 'fr'],
  //   defaultLocale: 'en',
  // },

  // Enable future Next.js features or experimental flags as they become stable
  experimental: {
    // appDir: true, // If using /app/ directory for layouts/pages (Next.js 13+)
    // serverActions: true, // If you use Next.js Server Actions
    // turbo: true, // For faster monorepo/dev
  },

  // Asset prefix for serving from CDN or subfolders (auto-detects for prod)
  assetPrefix: isProd ? 'https://cdn.troupeinc.com/' : undefined,

  // Enable PWA/Service Worker via next-pwa (if/when you want offline support)
  // Uncomment and configure if you use PWA!
  // pwa: {
  //   dest: 'public',
  //   register: true,
  //   skipWaiting: true,
  //   disable: !isProd,
  // },

  // Enable monorepo/workspaces support (uncomment if you go monorepo)
  // experimental: {
  //   ...experimental,
  //   externalDir: true,
  // },

  // Webpack customization: for advanced plugins, loaders, polyfills
  webpack(config, { isServer }) {
    // Example: Add custom aliases, loaders, etc.
    // config.resolve.alias['@components'] = path.join(__dirname, 'components')
    // Add other webpack mods here as needed
    return config
  },
}

module.exports = nextConfig

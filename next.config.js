/**
 * Troupe CryptoSpace Web – Next.js Configuration
 * Maxxed-out, production-grade config for all foreseeable future upgrades.
 * Led by ZIG ZAG (Gregg Leidy Jr., GLJ)
 */

const isProd = process.env.NODE_ENV === 'production'

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,

  images: {
    domains: [
      'images.unsplash.com',
      'ipfs.io',
      'cdn.troupeinc.com',
      'assets.troupeinc.com',
      'pbs.twimg.com',
      'avatars.githubusercontent.com'
    ],
    formats: ['image/avif', 'image/webp'],
    dangerouslyAllowSVG: false,
    deviceSizes: [320, 420, 768, 1024, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 128, 256, 384]
  },

  env: {
    NEXT_PUBLIC_SITE_NAME: 'Troupe CryptoSpace',
    NEXT_PUBLIC_BASE_URL: isProd
      ? 'https://troupeinc.com'
      : 'http://localhost:3000'
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'geolocation=(), microphone=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' }
        ]
      }
    ]
  },

  async rewrites() {
    return [
      {
        source: '/api/cryptodata/:path*',
        destination: 'https://api.troupecrypto.com/:path*'
      }
    ]
  },

  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true
      }
    ]
  },

  experimental: {
    // Future-proof for appDir, serverActions, turbo, etc.
    // Enable individually as needed
    // appDir: true,
    // serverActions: true,
    // turbo: true
  },

  assetPrefix: isProd ? 'https://cdn.troupeinc.com/' : undefined,

  webpack(config) {
    // Add custom aliases or loaders here if needed
    // Example: config.resolve.alias['@components'] = path.join(__dirname, 'components')
    return config
  }
}

module.exports = nextConfig
/** @type {import('next').NextConfig} */
const supabase = (process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://*.supabase.co').replace(/\/$/, '')
const supabaseWs = supabase.replace(/^https:/, 'wss:')

// Dozvoljeni izvori: nas domen, Supabase (podaci i realtime), Cloudinary (slike i upload), ui-avatars (rezervna slika berbera)
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://res.cloudinary.com https://ui-avatars.com ${supabase}`,
  "font-src 'self' data:",
  `connect-src 'self' ${supabase} ${supabaseWs} https://api.cloudinary.com`,
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ')

const securityHeaders = [
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Content-Security-Policy', value: csp },
]

const nextConfig = {
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/dqa59xeqg/**',
      },
    ],
  },
}

module.exports = nextConfig

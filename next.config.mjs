/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Página estática de captação (briefing) em /briefing
  async rewrites() {
    return {
      // briefing.librixacademy.com abre o briefing direto na raiz
      beforeFiles: [
        {
          source: '/',
          has: [{ type: 'host', value: 'briefing.librixacademy.com' }],
          destination: '/briefing/index.html',
        },
      ],
      afterFiles: [{ source: '/briefing', destination: '/briefing/index.html' }],
      fallback: [],
    }
  },
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  webpack: (config) => {
    // pdfjs-dist references canvas (native module) — not needed in browser builds
    config.resolve.alias = {
      ...config.resolve.alias,
      canvas: false,
      encoding: false,
    }
    return config
  },
}

export default nextConfig

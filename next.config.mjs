/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Página estática de captação (briefing) em /briefing
  async rewrites() {
    return {
      // briefing.librixacademy.com abre o briefing direto na raiz
      beforeFiles: [
        // briefing2.librixacademy.com: mesmo briefing, com outro número de WhatsApp
        {
          source: '/',
          has: [{ type: 'host', value: 'briefing2.librixacademy.com' }],
          destination: '/briefing2/index.html',
        },
        // sites.librixacademy.com abre o briefing de sites
        {
          source: '/',
          has: [{ type: 'host', value: 'sites.librixacademy.com' }],
          destination: '/sites/index.html',
        },
        // traducao.librixacademy.com abre a página de tradução
        {
          source: '/',
          has: [{ type: 'host', value: 'traducao.librixacademy.com' }],
          destination: '/traducao/index.html',
        },
        {
          source: '/',
          has: [{ type: 'host', value: 'briefing.librixacademy.com' }],
          destination: '/briefing/index.html',
        },
        ...['en', 'es', 'it'].map((l) => ({
          source: `/${l}`,
          has: [{ type: 'host', value: 'briefing.librixacademy.com' }],
          destination: `/briefing/${l}/index.html`,
        })),
      ],
      // Versões em inglês, espanhol e italiano: /briefing/en, /briefing/es, /briefing/it
      afterFiles: [
        { source: '/briefing2', destination: '/briefing2/index.html' },
        { source: '/sites', destination: '/sites/index.html' },
        { source: '/traducao', destination: '/traducao/index.html' },
        { source: '/briefing', destination: '/briefing/index.html' },
        { source: '/briefing/en', destination: '/briefing/en/index.html' },
        { source: '/briefing/es', destination: '/briefing/es/index.html' },
        { source: '/briefing/it', destination: '/briefing/it/index.html' },
      ],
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

import tailwindcss from '@tailwindcss/vite'

// Static portfolio: `npm run generate` writes a plain HTML site to .output/public (host it anywhere).
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || '').replace(/\/$/, '')

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  css: ['~/assets/css/main.css'],
  devServer: { port: 8085 },
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: { public: { siteUrl } },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'theme-color', content: '#0b1020' }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  }
})

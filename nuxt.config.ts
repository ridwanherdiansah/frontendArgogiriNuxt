export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['@/assets/css/main.css'],

  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},
      autoprefixer: {},
    },
  },

  routeRules: {
    '/api-prod/**': {
      proxy: {
        to: `${process.env.API_BASE_URL}/api/argogiri/**`,
      }
    }
  },

  modules: [
    '@nuxt/image',
    '@nuxt/ui',
  ],
})

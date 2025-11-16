// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxt/image',
    '@nuxtjs/i18n',
    '@vueuse/nuxt',
  ],

  // Runtime configuration
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:8000/api/v1',
      apiUrl: process.env.NUXT_PUBLIC_API_URL || 'http://localhost:8000',
      appUrl: process.env.NUXT_PUBLIC_APP_URL || 'http://localhost:3000',
      stripePublishableKey: process.env.NUXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '',
      mapboxToken: process.env.NUXT_PUBLIC_MAPBOX_TOKEN || '',
      googleMapsKey: process.env.NUXT_PUBLIC_GOOGLE_MAPS_KEY || '',
      sentryDsn: process.env.NUXT_PUBLIC_SENTRY_DSN || '',
      googleOAuthClientId: process.env.NUXT_PUBLIC_GOOGLE_OAUTH_CLIENT_ID || '',
      facebookAppId: process.env.NUXT_PUBLIC_FACEBOOK_APP_ID || '',
    },
  },

  // App configuration
  app: {
    head: {
      title: 'Dhitrips - Find Your Perfect Stay',
      titleTemplate: '%s | Dhitrips',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          hid: 'description',
          name: 'description',
          content: 'Discover and book amazing properties for your next trip with Dhitrips. Browse thousands of verified listings worldwide.'
        },
        { name: 'format-detection', content: 'telephone=no' },
        { property: 'og:site_name', content: 'Dhitrips' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@dhitrips' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap'
        },
      ],
      script: [],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
    layoutTransition: { name: 'layout', mode: 'out-in' },
  },

  // CSS configuration
  css: [
    '~/assets/css/main.css',
    'leaflet/dist/leaflet.css',
  ],

  // Tailwind CSS configuration
  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config',
    exposeConfig: false,
    viewer: true,
  },

  // i18n configuration
  i18n: {
    locales: [
      {
        code: 'en',
        iso: 'en-US',
        file: 'en.json',
        name: 'English',
      },
      {
        code: 'es',
        iso: 'es-ES',
        file: 'es.json',
        name: 'Español',
      },
      {
        code: 'fr',
        iso: 'fr-FR',
        file: 'fr.json',
        name: 'Français',
      },
    ],
    lazy: true,
    langDir: 'locales',
    defaultLocale: 'en',
    strategy: 'no_prefix',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
    },
    vueI18n: './i18n.config.ts',
  },

  // Image configuration
  image: {
    quality: 80,
    format: ['webp', 'avif', 'jpg'],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
      '2xl': 1536,
    },
    domains: ['localhost', process.env.NUXT_PUBLIC_API_URL || ''],
  },

  // Nitro configuration for SSR caching
  nitro: {
    compressPublicAssets: true,
    routeRules: {
      // Cache static pages
      '/': {
        swr: 60 * 60, // 1 hour stale-while-revalidate
        headers: {
          'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
      },
      // Cache property listings with revalidation
      '/search': {
        swr: 60 * 10, // 10 minutes
        headers: {
          'Cache-Control': 'public, max-age=600, s-maxage=600',
        },
      },
      // Cache property details
      '/properties/**': {
        swr: 60 * 30, // 30 minutes
        headers: {
          'Cache-Control': 'public, max-age=1800, s-maxage=1800',
        },
      },
      // API routes - no cache
      '/api/**': {
        cors: true,
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
        },
      },
      // Account pages - no cache
      '/account/**': {
        ssr: true,
        headers: {
          'Cache-Control': 'private, no-cache, no-store, must-revalidate',
        },
      },
    },
  },

  // TypeScript configuration
  typescript: {
    strict: true,
    shim: false,
    typeCheck: true,
  },

  // Vite configuration
  vite: {
    optimizeDeps: {
      include: ['axios', 'date-fns', 'leaflet'],
    },
    define: {
      'process.env.DEBUG': false,
    },
  },

  // Build configuration
  build: {
    transpile: ['@stripe/stripe-js'],
  },

  // Experimental features
  experimental: {
    payloadExtraction: true,
    viewTransition: true,
  },

  compatibilityDate: '2024-01-15',
})

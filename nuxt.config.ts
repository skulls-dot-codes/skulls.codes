import tailwindcss from "@tailwindcss/vite"

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxt/fonts', '@nuxthub/core', "nitro-cloudflare-dev"],
  devtools: { enabled: true },
  compatibilityDate: '2026-08-04',

  devServer: {
    host: '127.0.0.1',
    port: 3000
  },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [
      tailwindcss()
    ]
  },

  content: {
   experimental: { sqliteConnector: 'native' }
 },

  fonts: {
    provider: 'bunny',
    defaults: {
      weights: [400, 800]
    }
  },

  app: {
    head: {
      title: 'skulls.codes',
      htmlAttrs: {
        lang: 'en'
      },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    }
  },

  hub: {
    kv: {
      driver: 'cloudflare-kv-binding',
      namespaceId: '1db44757dd4b48dda75fce3751ffd5d8'
    },
    cache: {
      driver: 'cloudflare-kv-binding',
      namespaceId: 'a47c07e23be04793801ac8e4e98d3a59'
    }
  },

  nitro: {
    preset: "cloudflare_module",

    cloudflare: {
      deployConfig: true,
      nodeCompat: true
    }
  }
})
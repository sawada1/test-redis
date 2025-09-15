import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  modules: ['@pinia/nuxt'],
  plugins: ['~/plugins/preload.server.ts', '~/plugins/preload.client.ts'],
  typescript: { strict: true }
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'offline.html'],
      manifest: {
        name: 'HALCYON — Gaming Top Up',
        short_name: 'HALCYON',
        description: 'A considered destination for your gaming essentials.',
        theme_color: '#f5f6f8',
        background_color: '#f5f6f8',
        display: 'standalone',
        start_url: '/',
        icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }]
      },
      workbox: {
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\\/api\\//],
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,jpeg,webp,woff2}']
      }
    })
  ]
})
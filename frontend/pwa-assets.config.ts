import { defineConfig } from '@vite-pwa/assets-generator/config'

/**
 * Konfigurasi generator ikon PWA (dijalankan manual, hasil PNG di-commit):
 *   npx pwa-assets-generator
 *
 * Sumber: public/icons/icon.svg (token DESIGN.md: #2563EB + putih).
 * `maskable` & `apple` diberi latar biru penuh supaya tidak terpotong
 * bentuk bulat/rounded milik Android & iOS.
 */
export default defineConfig({
  preset: {
    transparent: {
      sizes: [192, 512],
    },
    maskable: {
      sizes: [512],
      padding: 0.15,
      resizeOptions: { background: '#2563EB' },
    },
    apple: {
      sizes: [180],
      padding: 0.1,
      resizeOptions: { background: '#2563EB' },
    },
  },
  images: ['public/icons/icon.svg'],
})

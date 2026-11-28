import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
// Portfolio dibuka di https://hudazubir.com/nhz-portfolio/
// Fail dibina ke dist/nhz-portfolio/, jadi hudazubir.com/ (akar) tiada apa-apa.
const BASE = '/nhz-portfolio/'

export default defineConfig({
  base: BASE,
  build: {
    outDir: `dist${BASE}`,
    emptyOutDir: true,
  },
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})


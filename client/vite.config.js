import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
  tailwindcss(),],
  server: {
    sourcemapIgnoreList: () => true, // Vite dev server sourcemap isteklerini yoksayar
  },
  build: {
    sourcemap: false,
  },
  css: {
    devSourcemap: false,
  }
})

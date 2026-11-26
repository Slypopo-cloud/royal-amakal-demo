
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/royal-amakal-demo/',
  plugins: [react()],
  build: {
    assetsInlineLimit: 100000, // Inline assets up to 100KB as base64 Data URLs for reliable PDF generation
  },
})

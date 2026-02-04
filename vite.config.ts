import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const baseUrl = process.env.BASE_URL ?? '/Propuesta-Interactiva/'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: baseUrl,
  build: {
    // Fix CSP issues with GitHub Pages
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
    // Reduce chunk size warnings
    chunkSizeWarningLimit: 1000,
  },
  server: {
    port: 5173,
    open: true
  }
})

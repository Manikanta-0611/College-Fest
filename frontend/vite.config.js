import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://127.0.0.1:5000' } },
  build: {
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('scheduler')) {
              return 'vendor-react';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
            if (id.includes('@supabase')) {
            }
            if (id.includes('jspdf') || id.includes('html2canvas')) {
              return 'vendor-pdf-tools';
            }
            if (id.includes('canvas-confetti') || id.includes('qrcode.react')) {
              return 'vendor-ui-helpers';
            }
            return 'vendor-common';
          }
        }
      }
    }
  }
})


import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // ✅ Use HTTP here
        changeOrigin: true,
        secure: false, // ✅ Disable SSL verification (optional for HTTP)
      },
    },
  },
  plugins: [react()],
})


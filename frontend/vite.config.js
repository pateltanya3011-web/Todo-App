import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/add': 'http://localhost:3000',
      '/show': 'http://localhost:3000',
    },
  },
})

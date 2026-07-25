import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  server: {
    proxy: {
      '/api/instagram': {
        target: 'https://feedframer.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/instagram/, '/api/v1/me?api_key=6da8ab4cef046d0590e472fe1865ca4f423ab9857a35beee4288b35d3b5960b4')
      }
    }
  }
})
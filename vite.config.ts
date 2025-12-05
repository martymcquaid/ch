import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/chipify/projects/8f1b994c-1911-4321-b02c-c4b740a7fcf9/preview',
  plugins: [react()],
  css: {
    // Ensure CSS is processed and injected correctly
    devSourcemap: true,
  },
  server: {
    port: 5244,
    host: true,
    strictPort: true,
    hmr: {
      // HMR will be proxied through our backend
      port: 5244,
    },
  },
})

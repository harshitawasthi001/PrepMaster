import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// Requires Node.js >= 20.16.0
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    // Target modern browsers — aligns with Node 20 ES2023 support
    target: 'es2022',
  },
})

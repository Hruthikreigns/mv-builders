import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    base: env.VITE_BASE || '/',
    plugins: [react(), tailwindcss()],
    build: { chunkSizeWarningLimit: 1100, target: 'es2022' },
  }
})

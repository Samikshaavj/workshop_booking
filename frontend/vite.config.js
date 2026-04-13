import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Dev server should run at '/', but production build assets must be served by Django.
  base: command === 'serve' ? '/' : '/static/frontend/',
  build: {
    outDir: '../workshop_app/static/frontend',
    emptyOutDir: true,
  },
}))


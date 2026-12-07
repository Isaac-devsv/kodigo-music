import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base: nombre del repositorio para que funcione en GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: '/kodigo-music/',
})

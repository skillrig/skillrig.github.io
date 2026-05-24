import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// base '/' — skillrig.github.io is an org Pages repo served at the apex (skillrig.dev).
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project sites need a base path: /your-repo-name/
// User sites (username.github.io) use base: '/'
// Override locally: set VITE_BASE_PATH=/your-repo-name/ before npm run build
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/',
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative paths, so the build works at /tareq/ on GitHub Pages and at the root of a custom domain.
  base: './',
})

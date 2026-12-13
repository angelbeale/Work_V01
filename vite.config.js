import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // '/' locally. On GitHub Pages the deploy workflow sets BASE_PATH to the
  // site's path, e.g. '/Website/' for a project site, or '/' for
  // angelbeale.github.io or a custom domain.
  base: process.env.BASE_PATH || '/',
})

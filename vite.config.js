import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The site is served from https://kahlen2008.github.io/kahlensreactportfolio/,
// so every asset URL and route needs this prefix in the production build.
export default defineConfig({
  plugins: [react()],
  base: '/kahlensreactportfolio/',
})

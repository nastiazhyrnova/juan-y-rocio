import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Full site address for the link preview tags in index.html.
// Vercel provides its own address when it builds the site.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
process.env.VITE_SITE_URL = vercelHost
  ? `https://${vercelHost}/`
  : 'https://nastiazhyrnova.github.io/juan-y-rocio/'

// https://vite.dev/config/
export default defineConfig({
  // Relative paths, so the site also works from a subfolder (GitHub Pages)
  base: './',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
})

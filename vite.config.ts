import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { staticRoutes } from './scripts/static-routes.ts'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  // GitHub Pages serves the site from /repository-name/. Everywhere else it lives at the root.
  const base = `/${(env.VITE_BASE_PATH ?? '/').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/')
  const siteUrl = (env.VITE_SITE_URL || 'https://ateliernoma.example').replace(/\/+$/, '')

  return {
    base,
    plugins: [react(), tailwindcss(), staticRoutes(siteUrl)],
  }
})

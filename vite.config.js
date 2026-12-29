import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import contactHandler from './api/contact.js'

/**
 * Dev-only middleware that mounts api/contact.js on POST /api/contact
 * so the contact form sends real emails during `npm run dev`.
 * Credentials stay strictly server-side (never exposed via import.meta.env).
 */
function contactApiDevPlugin() {
  return {
    name: 'contact-api-dev-middleware',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '')
      if (env.EMAIL_USER && !process.env.EMAIL_USER) {
        process.env.EMAIL_USER = env.EMAIL_USER
      }
      if (env.EMAIL_PASS && !process.env.EMAIL_PASS) {
        process.env.EMAIL_PASS = env.EMAIL_PASS
      }

      server.middlewares.use('/api/contact', async (req, res) => {
        try {
          await contactHandler(req, res)
        } catch (err) {
          console.error('[vite-dev /api/contact]', err?.message || err)
          if (!res.headersSent) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({ error: 'Unexpected server error.' }))
          }
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), contactApiDevPlugin()],
})

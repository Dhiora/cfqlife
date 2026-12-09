import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { forwardToGoogleForm } from './server/googleFormProxy.js'

// Serves POST /api/submit-form during `npm run dev` and `npm run preview`.
function submitFormApi() {
  const middleware = (req, res, next) => {
    if (req.url !== '/api/submit-form') return next()
    if (req.method !== 'POST') {
      res.statusCode = 405
      return res.end()
    }
    let body = ''
    req.on('data', (chunk) => (body += chunk))
    req.on('end', async () => {
      const result = await forwardToGoogleForm(body)
      res.statusCode = result.ok ? 200 : 502
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(result))
    })
  }
  return {
    name: 'submit-form-api',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), submitFormApi()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})

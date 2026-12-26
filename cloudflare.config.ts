import { bindings, defineConfig } from '@cloudflare/config/public'

export default defineConfig({
  worker: {
    name: 'dan-tsurev-portfolio',
    compatibilityDate: '2026-12-17',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: '@tanstack/react-start/server-entry',
    observability: {
      enabled: true,
      redactQueryString: true,
      logs: {
        enabled: true,
        headSamplingRate: 1,
        invocationLogs: true,
      },
      traces: {
        enabled: true,
        headSamplingRate: 0.1,
      },
    },
    env: {
      PUBLIC_SITE_URL: bindings.text('https://dan-tsurev-portfolio.workers.dev'),
      HIGGSFIELD_API_BASE: bindings.text('https://api.higgsfield.ai'),
      // Secrets are optional at boot so public portfolio routes always render.
      // Configure SESSION_SECRET (and optional HF_CREDENTIALS / STUDIO_OWNER_PASSPHRASE)
      // in `.dev.vars` locally or via `wrangler secret put` / `cf` in production.
    },
  },
})

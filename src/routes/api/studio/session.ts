import { createFileRoute } from '@tanstack/react-router'
import { getStudioEnv, resolveStudioAuth } from '@/lib/studio/higgsfield-server'
import type { StudioSessionStatus } from '@/lib/studio/types'

export const Route = createFileRoute('/api/studio/session')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const env = await getStudioEnv()
        const encryptionReady = Boolean(env.SESSION_SECRET && env.SESSION_SECRET.length >= 16)
        const ownerModeAvailable = Boolean(
          encryptionReady &&
            env.HF_CREDENTIALS &&
            env.HF_CREDENTIALS.includes(':') &&
            env.STUDIO_OWNER_PASSPHRASE &&
            env.STUDIO_OWNER_PASSPHRASE.length >= 6,
        )

        const auth = await resolveStudioAuth(request, env)
        const payload: StudioSessionStatus = auth
          ? {
              authenticated: true,
              mode: auth.mode,
              keyHint: auth.keyHint,
              ownerModeAvailable,
              encryptionReady,
            }
          : {
              authenticated: false,
              ownerModeAvailable,
              encryptionReady,
            }

        return Response.json(payload, {
          headers: { 'Cache-Control': 'no-store' },
        })
      },
    },
  },
})

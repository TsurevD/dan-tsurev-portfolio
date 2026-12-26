import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import {
  buildSetSessionCookie,
  constantTimeSecretEqual,
  maskKeyId,
  sealSessionCookie,
} from '@/lib/studio/crypto'
import { getStudioEnv, jsonError } from '@/lib/studio/higgsfield-server'

const ownerAuthSchema = z.object({
  passphrase: z.string().min(1).max(256),
})

export const Route = createFileRoute('/api/studio/auth/owner')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const env = await getStudioEnv()
        if (!env.SESSION_SECRET || env.SESSION_SECRET.length < 16) {
          return jsonError('SESSION_SECRET is not configured on the server.', 503)
        }
        if (
          !env.HF_CREDENTIALS ||
          !env.HF_CREDENTIALS.includes(':') ||
          !env.STUDIO_OWNER_PASSPHRASE
        ) {
          return jsonError('Owner workspace mode is not configured on this server.', 503)
        }

        let body: unknown
        try {
          body = await request.json()
        } catch {
          return jsonError('Invalid JSON payload.', 400)
        }

        const parsed = ownerAuthSchema.safeParse(body)
        if (!parsed.success) {
          return jsonError('Passphrase is required.', 400)
        }

        const matches = await constantTimeSecretEqual(
          parsed.data.passphrase,
          env.STUDIO_OWNER_PASSPHRASE,
        )
        if (!matches) {
          console.log(JSON.stringify({ event: 'studio_owner_auth_denied' }))
          return jsonError('Invalid owner passphrase.', 401)
        }

        const [keyId = ''] = env.HF_CREDENTIALS.split(':')
        const sealed = await sealSessionCookie(
          { mode: 'owner', keyHint: maskKeyId(keyId) },
          env.SESSION_SECRET,
        )

        console.log(JSON.stringify({ event: 'studio_owner_auth_ok' }))
        return Response.json(
          { authenticated: true, mode: 'owner', keyHint: maskKeyId(keyId) },
          {
            headers: {
              'Set-Cookie': buildSetSessionCookie(sealed, request),
              'Cache-Control': 'no-store',
            },
          },
        )
      },
    },
  },
})

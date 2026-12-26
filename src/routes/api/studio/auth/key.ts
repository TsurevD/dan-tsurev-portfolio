import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import {
  buildSetSessionCookie,
  maskKeyId,
  sealSessionCookie,
} from '@/lib/studio/crypto'
import {
  fetchHiggsfieldUsage,
  getStudioEnv,
  jsonError,
} from '@/lib/studio/higgsfield-server'

const keyAuthSchema = z.object({
  keyId: z.string().trim().min(4).max(200),
  keySecret: z.string().trim().min(4).max(300),
})

export const Route = createFileRoute('/api/studio/auth/key')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const env = await getStudioEnv()
        if (!env.SESSION_SECRET || env.SESSION_SECRET.length < 16) {
          return jsonError(
            'SESSION_SECRET must be configured on the server before encrypting user API keys.',
            503,
          )
        }

        let body: unknown
        try {
          body = await request.json()
        } catch {
          return jsonError('Invalid JSON payload.', 400)
        }

        const parsed = keyAuthSchema.safeParse(body)
        if (!parsed.success) {
          return jsonError('Please provide both a valid Higgsfield Key ID and Secret.', 400)
        }

        const credentials = `${parsed.data.keyId}:${parsed.data.keySecret}`

        // Verify live against Higgsfield Cloud API before issuing a session cookie
        const check = await fetchHiggsfieldUsage(credentials, env, '7d')
        if (!check.ok && (check.status === 401 || check.status === 403)) {
          return jsonError(
            'Higgsfield rejected these credentials. Verify your KEY_ID and KEY_SECRET at open.higgsfield.ai.',
            401,
          )
        }
        if (!check.ok) {
          console.error(
            JSON.stringify({ event: 'studio_key_verify_upstream_error', status: check.status }),
          )
          return jsonError(`Unable to verify credentials with Higgsfield: ${check.error}`, 502)
        }

        const keyHint = maskKeyId(parsed.data.keyId)
        const sealed = await sealSessionCookie(
          {
            mode: 'user_key',
            credentials,
            keyHint,
          },
          env.SESSION_SECRET,
        )

        return Response.json(
          { authenticated: true, mode: 'user_key', keyHint },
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

import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import {
  cancelHiggsfieldJob,
  getStudioEnv,
  jsonError,
  resolveStudioAuth,
} from '@/lib/studio/higgsfield-server'

const cancelSchema = z.object({
  cancelUrl: z.string().url(),
})

export const Route = createFileRoute('/api/studio/cancel')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const env = await getStudioEnv()
        const auth = await resolveStudioAuth(request, env)
        if (!auth) {
          return jsonError('Authentication required.', 401)
        }

        let body: unknown
        try {
          body = await request.json()
        } catch {
          return jsonError('Invalid JSON payload.', 400)
        }

        const parsed = cancelSchema.safeParse(body)
        if (!parsed.success) {
          return jsonError('Valid cancelUrl is required.', 400)
        }

        try {
          const cancelled = await cancelHiggsfieldJob(auth.credentials, parsed.data.cancelUrl)
          return Response.json({ cancelled }, { headers: { 'Cache-Control': 'no-store' } })
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Cancel failed'
          return jsonError(message, 400)
        }
      },
    },
  },
})

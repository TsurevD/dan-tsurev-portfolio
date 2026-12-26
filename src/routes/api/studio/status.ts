import { createFileRoute } from '@tanstack/react-router'
import {
  getStudioEnv,
  jsonError,
  pollHiggsfieldStatus,
  resolveStudioAuth,
} from '@/lib/studio/higgsfield-server'

export const Route = createFileRoute('/api/studio/status')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const env = await getStudioEnv()
        const auth = await resolveStudioAuth(request, env)
        if (!auth) {
          return jsonError('Authentication required.', 401)
        }

        const url = new URL(request.url)
        const statusUrl = url.searchParams.get('statusUrl')
        if (!statusUrl) {
          return jsonError('Missing statusUrl query parameter.', 400)
        }

        try {
          const result = await pollHiggsfieldStatus(auth.credentials, statusUrl)
          return Response.json(result, {
            headers: { 'Cache-Control': 'no-store' },
          })
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Status check failed'
          return jsonError(message, 400)
        }
      },
    },
  },
})

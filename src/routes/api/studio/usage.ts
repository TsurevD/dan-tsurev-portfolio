import { createFileRoute } from '@tanstack/react-router'
import {
  fetchHiggsfieldUsage,
  getStudioEnv,
  jsonError,
  resolveStudioAuth,
} from '@/lib/studio/higgsfield-server'

export const Route = createFileRoute('/api/studio/usage')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const env = await getStudioEnv()
        const auth = await resolveStudioAuth(request, env)
        if (!auth) {
          return jsonError('Authentication required.', 401)
        }

        const url = new URL(request.url)
        const timeframe = url.searchParams.get('timeframe') === '7d' ? '7d' : '30d'
        const result = await fetchHiggsfieldUsage(auth.credentials, env, timeframe)
        if (!result.ok) {
          return jsonError(result.error, result.status >= 400 && result.status < 600 ? result.status : 502)
        }

        return Response.json(result.data, {
          headers: { 'Cache-Control': 'no-store' },
        })
      },
    },
  },
})

import { createFileRoute } from '@tanstack/react-router'
import { buildClearSessionCookie } from '@/lib/studio/crypto'

export const Route = createFileRoute('/api/studio/auth/logout')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        return Response.json(
          { authenticated: false },
          {
            headers: {
              'Set-Cookie': buildClearSessionCookie(request),
              'Cache-Control': 'no-store',
            },
          },
        )
      },
    },
  },
})

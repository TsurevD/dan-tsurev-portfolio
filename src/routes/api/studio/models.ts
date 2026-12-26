import { createFileRoute } from '@tanstack/react-router'
import { HIGGSFIELD_MODELS } from '@/lib/studio/models'

export const Route = createFileRoute('/api/studio/models')({
  server: {
    handlers: {
      GET: async () => {
        return Response.json(
          { models: HIGGSFIELD_MODELS },
          { headers: { 'Cache-Control': 'public, max-age=300' } },
        )
      },
    },
  },
})

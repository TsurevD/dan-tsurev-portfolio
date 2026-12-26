import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import {
  estimateHiggsfieldCost,
  getStudioEnv,
  jsonError,
  resolveStudioAuth,
} from '@/lib/studio/higgsfield-server'
import { buildModelInput, getModelById } from '@/lib/studio/models'

const estimateSchema = z.object({
  modelId: z.string().min(3).max(160),
  prompt: z.string().trim().min(1).max(2000),
  aspectRatio: z.string().max(16).optional(),
  duration: z.number().int().min(1).max(60).optional(),
  resolution: z.string().max(16).optional(),
})

export const Route = createFileRoute('/api/studio/estimate')({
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

        const parsed = estimateSchema.safeParse(body)
        if (!parsed.success) {
          return jsonError('Invalid generation parameters.', 400)
        }

        const spec = getModelById(parsed.data.modelId)
        if (!spec) {
          return jsonError('Unsupported model endpoint.', 400)
        }

        const input = buildModelInput(spec, parsed.data)
        const result = await estimateHiggsfieldCost(auth.credentials, env, spec.id, input)
        if (!result.ok) {
          return jsonError(result.error, result.status >= 400 && result.status < 600 ? result.status : 502)
        }

        return Response.json(
          { modelId: spec.id, usd: result.usd, raw: result.raw },
          { headers: { 'Cache-Control': 'no-store' } },
        )
      },
    },
  },
})

import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import {
  getStudioEnv,
  jsonError,
  resolveStudioAuth,
  submitHiggsfieldJob,
} from '@/lib/studio/higgsfield-server'
import { buildModelInput, getModelById } from '@/lib/studio/models'
import type { StudioJobRecord } from '@/lib/studio/types'

const generateSchema = z.object({
  modelId: z.string().min(3).max(160),
  prompt: z.string().trim().min(1).max(2000),
  aspectRatio: z.string().max(16).optional(),
  duration: z.number().int().min(1).max(60).optional(),
  resolution: z.string().max(16).optional(),
})

export const Route = createFileRoute('/api/studio/generate')({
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

        const parsed = generateSchema.safeParse(body)
        if (!parsed.success) {
          return jsonError('Please enter a valid prompt and parameters.', 400)
        }

        const spec = getModelById(parsed.data.modelId)
        if (!spec) {
          return jsonError('Unsupported model endpoint.', 400)
        }

        const input = buildModelInput(spec, parsed.data)

        try {
          const submitted = await submitHiggsfieldJob(auth.credentials, env, spec.id, input)
          const record: StudioJobRecord = {
            requestId: submitted.requestId,
            statusUrl: submitted.statusUrl,
            cancelUrl: submitted.cancelUrl,
            modelId: spec.id,
            modelLabel: spec.label,
            kind: spec.kind,
            prompt: parsed.data.prompt,
            aspectRatio: String(input.aspect_ratio ?? spec.defaultAspectRatio),
            duration: typeof input.duration === 'number' ? input.duration : undefined,
            resolution: typeof input.resolution === 'string' ? input.resolution : undefined,
            status: submitted.status,
            images: submitted.images,
            video: submitted.video,
            createdAt: new Date().toISOString(),
          }

          console.log(
            JSON.stringify({
              event: 'studio_generate_submitted',
              model: spec.id,
              kind: spec.kind,
              mode: auth.mode,
            }),
          )

          return Response.json(record, {
            status: 202,
            headers: { 'Cache-Control': 'no-store' },
          })
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Higgsfield generation failed'
          console.error(JSON.stringify({ event: 'studio_generate_error', model: spec.id, message }))
          return jsonError(message, 502)
        }
      },
    },
  },
})

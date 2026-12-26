export type StudioMediaKind = 'image' | 'video'

export interface StudioModelSpec {
  id: string
  label: string
  provider: string
  kind: StudioMediaKind
  description: string
  aspectRatios: string[]
  defaultAspectRatio: string
  durations?: number[]
  defaultDuration?: number
  resolutions?: string[]
  defaultResolution?: string
}

/**
 * Curated catalog of documented Higgsfield API endpoints.
 * Paths match https://docs.higgsfield.ai model routes.
 */
export const HIGGSFIELD_MODELS: StudioModelSpec[] = [
  {
    id: 'higgsfield-ai/soul/v2/standard',
    label: 'Higgsfield Soul 2 (Standard)',
    provider: 'Higgsfield',
    kind: 'image',
    description: 'Editorial-grade proprietary text-to-image model by Higgsfield.',
    aspectRatios: ['1:1', '16:9', '9:16', '4:3', '3:4'],
    defaultAspectRatio: '16:9',
  },
  {
    id: 'flux-pro/kontext/max/text-to-image',
    label: 'FLUX Pro Kontext Max',
    provider: 'Black Forest Labs',
    kind: 'image',
    description: 'High-fidelity text-to-image generation with strong composition control.',
    aspectRatios: ['1:1', '16:9', '9:16', '4:3', '3:4'],
    defaultAspectRatio: '16:9',
  },
  {
    id: 'kling-video/v4.0/text-to-video',
    label: 'Kling 4.0 Text-to-Video',
    provider: 'Kuaishou',
    kind: 'video',
    description: 'Cinematic motion and dynamic camera control up to 1080p.',
    aspectRatios: ['16:9', '9:16', '1:1'],
    defaultAspectRatio: '16:9',
    durations: [5, 10],
    defaultDuration: 5,
    resolutions: ['720p', '1080p'],
    defaultResolution: '720p',
  },
  {
    id: 'alibaba/wan-3.0-prime/text-to-video',
    label: 'Wan 3.0 Prime',
    provider: 'Alibaba',
    kind: 'video',
    description: 'Rich atmospheric video generation for concept trailers and motion.',
    aspectRatios: ['16:9', '9:16', '1:1'],
    defaultAspectRatio: '16:9',
    durations: [5, 10],
    defaultDuration: 5,
    resolutions: ['720p', '1080p'],
    defaultResolution: '720p',
  },
  {
    id: 'higgsfield-ai/seedance/v2',
    label: 'Seedance v2',
    provider: 'Higgsfield / ByteDance',
    kind: 'video',
    description: 'Expressive short-form visual sequences and product teasers.',
    aspectRatios: ['16:9', '9:16', '1:1'],
    defaultAspectRatio: '16:9',
    durations: [5],
    defaultDuration: 5,
  },
]

export function getModelById(id: string): StudioModelSpec | undefined {
  return HIGGSFIELD_MODELS.find((m) => m.id === id)
}

export function buildModelInput(
  spec: StudioModelSpec,
  params: {
    prompt: string
    aspectRatio?: string
    duration?: number
    resolution?: string
  },
): Record<string, unknown> {
  const input: Record<string, unknown> = {
    prompt: params.prompt.trim(),
    aspect_ratio:
      params.aspectRatio && spec.aspectRatios.includes(params.aspectRatio)
        ? params.aspectRatio
        : spec.defaultAspectRatio,
  }

  if (spec.durations?.length) {
    input.duration =
      params.duration && spec.durations.includes(params.duration)
        ? params.duration
        : spec.defaultDuration ?? spec.durations[0]
  }

  if (spec.resolutions?.length) {
    input.resolution =
      params.resolution && spec.resolutions.includes(params.resolution)
        ? params.resolution
        : spec.defaultResolution ?? spec.resolutions[0]
  }

  return input
}

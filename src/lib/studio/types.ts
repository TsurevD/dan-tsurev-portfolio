import type { StudioMediaKind } from './models'

export type StudioAuthMode = 'owner' | 'user_key'

export interface StudioSessionStatus {
  authenticated: boolean
  mode?: StudioAuthMode
  keyHint?: string
  ownerModeAvailable: boolean
  encryptionReady: boolean
}

export interface StudioUsageSummary {
  timeframe: '7d' | '30d'
  start: string
  end: string
  completedCount: number | null
  estimatedUsd: number | null
  rawSummary: Record<string, unknown> | null
}

export interface StudioEstimateResult {
  modelId: string
  usd: string | null
  raw: Record<string, unknown>
}

export type StudioJobStatus = 'queued' | 'in_progress' | 'completed' | 'failed' | 'nsfw'

export interface StudioJobRecord {
  requestId: string
  statusUrl: string
  cancelUrl?: string
  modelId: string
  modelLabel: string
  kind: StudioMediaKind
  prompt: string
  aspectRatio: string
  duration?: number
  resolution?: string
  status: StudioJobStatus
  images?: Array<{ url: string }>
  video?: { url: string }
  error?: string
  createdAt: string
  completedAt?: string
}

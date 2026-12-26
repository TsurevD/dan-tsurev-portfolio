import { createHiggsfieldClient } from '@higgsfield/client/v2'
import {
  isAllowedHiggsfieldApiUrl,
  isAllowedHiggsfieldMediaUrl,
  openSessionCookie,
  readCookieFromRequest,
  STUDIO_COOKIE_NAME,
} from './crypto'
import type { StudioAuthMode, StudioJobStatus, StudioUsageSummary } from './types'

export interface WorkerStudioEnv {
  SESSION_SECRET?: string
  HF_CREDENTIALS?: string
  STUDIO_OWNER_PASSPHRASE?: string
  HIGGSFIELD_API_BASE?: string
  PUBLIC_SITE_URL?: string
}

/**
 * Safely read Cloudflare Worker runtime bindings/secrets when available (TanStack Start + @cloudflare/vite-plugin).
 */
export async function getStudioEnv(): Promise<WorkerStudioEnv> {
  try {
    const mod = await import('cloudflare:workers')
    if (mod && typeof mod === 'object' && 'env' in mod && mod.env) {
      return mod.env as WorkerStudioEnv
    }
  } catch {
    // Fallback for non-Worker tooling contexts
  }
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
  return {
    SESSION_SECRET: proc?.env?.SESSION_SECRET,
    HF_CREDENTIALS: proc?.env?.HF_CREDENTIALS,
    STUDIO_OWNER_PASSPHRASE: proc?.env?.STUDIO_OWNER_PASSPHRASE,
    HIGGSFIELD_API_BASE: proc?.env?.HIGGSFIELD_API_BASE,
    PUBLIC_SITE_URL: proc?.env?.PUBLIC_SITE_URL,
  }
}

export function getApiBase(env: WorkerStudioEnv): string {
  const base = env.HIGGSFIELD_API_BASE?.trim() || 'https://api.higgsfield.ai'
  return base.replace(/\/+$/, '')
}

export interface ResolvedStudioAuth {
  mode: StudioAuthMode
  credentials: string
  keyHint?: string
}

export async function resolveStudioAuth(
  request: Request,
  env: WorkerStudioEnv,
): Promise<ResolvedStudioAuth | null> {
  if (!env.SESSION_SECRET) return null
  const cookie = readCookieFromRequest(request, STUDIO_COOKIE_NAME)
  if (!cookie) return null
  const payload = await openSessionCookie(cookie, env.SESSION_SECRET)
  if (!payload) return null

  if (payload.mode === 'owner') {
    if (!env.HF_CREDENTIALS || !env.HF_CREDENTIALS.includes(':')) return null
    return {
      mode: 'owner',
      credentials: env.HF_CREDENTIALS.trim(),
      keyHint: payload.keyHint,
    }
  }

  if (!payload.credentials || !payload.credentials.includes(':')) return null
  return {
    mode: 'user_key',
    credentials: payload.credentials.trim(),
    keyHint: payload.keyHint,
  }
}

export async function fetchHiggsfieldUsage(
  credentials: string,
  env: WorkerStudioEnv,
  timeframe: '7d' | '30d' = '30d',
): Promise<{ ok: true; data: StudioUsageSummary } | { ok: false; status: number; error: string }> {
  const days = timeframe === '7d' ? 7 : 30
  const end = new Date()
  const start = new Date(end.getTime() - days * 24 * 60 * 60 * 1000)

  const url = new URL(`${getApiBase(env)}/models/usage`)
  url.searchParams.set('start', start.toISOString())
  url.searchParams.set('end', end.toISOString())
  url.searchParams.set('timeframe', 'day')
  url.searchParams.set('expand', 'time_series')

  const res = await fetch(url.toString(), {
    method: 'GET',
    headers: {
      Authorization: `Key ${credentials}`,
      Accept: 'application/json',
    },
  })

  if (!res.ok) {
    let message = `Higgsfield API returned HTTP ${res.status}`
    try {
      const errBody = (await res.json()) as { detail?: string; message?: string; error?: string }
      message = errBody.detail || errBody.message || errBody.error || message
    } catch {
      // Keep status message
    }
    return { ok: false, status: res.status, error: message }
  }

  const raw = (await res.json()) as Record<string, unknown>

  // Extract completed count & USD estimate defensively across possible documented shapes
  let completedCount: number | null = null
  let estimatedUsd: number | null = null

  const totals = (raw.totals ?? raw.summary ?? raw) as Record<string, unknown>
  if (typeof totals.completed === 'number') completedCount = totals.completed
  else if (typeof totals.completed_count === 'number') completedCount = totals.completed_count
  else if (typeof totals.generations === 'number') completedCount = totals.generations

  const usdRaw = totals.estimated_cost_usd ?? totals.cost_usd ?? totals.usd
  if (typeof usdRaw === 'number') estimatedUsd = usdRaw
  else if (typeof usdRaw === 'string' && !Number.isNaN(Number(usdRaw))) estimatedUsd = Number(usdRaw)

  if (completedCount === null && Array.isArray(raw.time_series)) {
    let countSum = 0
    let costSum = 0
    let sawCount = false
    let sawCost = false
    for (const entry of raw.time_series as Array<Record<string, unknown>>) {
      if (typeof entry.completed === 'number') {
        countSum += entry.completed
        sawCount = true
      } else if (typeof entry.count === 'number') {
        countSum += entry.count
        sawCount = true
      }
      const c = entry.estimated_cost_usd ?? entry.cost_usd ?? entry.usd
      if (typeof c === 'number') {
        costSum += c
        sawCost = true
      } else if (typeof c === 'string' && !Number.isNaN(Number(c))) {
        costSum += Number(c)
        sawCost = true
      }
    }
    if (sawCount) completedCount = countSum
    if (sawCost && estimatedUsd === null) estimatedUsd = costSum
  }

  return {
    ok: true,
    data: {
      timeframe,
      start: start.toISOString(),
      end: end.toISOString(),
      completedCount,
      estimatedUsd,
      rawSummary: raw,
    },
  }
}

export async function estimateHiggsfieldCost(
  credentials: string,
  env: WorkerStudioEnv,
  modelId: string,
  input: Record<string, unknown>,
): Promise<{ ok: true; usd: string | null; raw: Record<string, unknown> } | { ok: false; status: number; error: string }> {
  const cleanModel = modelId.replace(/^\/+/, '')
  const url = `${getApiBase(env)}/estimate/${cleanModel}`
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Key ${credentials}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(input),
  })

  if (!res.ok) {
    let message = `Estimate failed (HTTP ${res.status})`
    try {
      const errBody = (await res.json()) as { detail?: string; message?: string; error?: string }
      message = errBody.detail || errBody.message || errBody.error || message
    } catch {
      // Keep status message
    }
    return { ok: false, status: res.status, error: message }
  }

  const raw = (await res.json()) as Record<string, unknown>
  const usd =
    typeof raw.usd === 'string'
      ? raw.usd
      : typeof raw.usd === 'number'
        ? raw.usd.toFixed(4)
        : null

  return { ok: true, usd, raw }
}

/**
 * Submit an async job using the official @higgsfield/client/v2 SDK (never blocks Worker awaiting render completion).
 */
export async function submitHiggsfieldJob(
  credentials: string,
  env: WorkerStudioEnv,
  modelId: string,
  input: Record<string, unknown>,
): Promise<{
  requestId: string
  statusUrl: string
  cancelUrl?: string
  status: StudioJobStatus
  images?: Array<{ url: string }>
  video?: { url: string }
}> {
  const client = createHiggsfieldClient({
    credentials,
    baseURL: getApiBase(env),
  })

  // withPolling: false returns immediately with request_id + status_url so Cloudflare Workers stay snappy
  const response = await client.subscribe(modelId, {
    input,
    withPolling: false,
  })

  const resp = response as unknown as {
    status?: string
    request_id?: string
    status_url?: string
    cancel_url?: string
    images?: Array<{ url: string }>
    video?: { url: string }
  }

  const requestId = resp.request_id || crypto.randomUUID()
  const statusUrl =
    resp.status_url || `https://api.higgsfield.ai/requests/${encodeURIComponent(requestId)}/status`
  const cancelUrl = resp.cancel_url

  return {
    requestId,
    statusUrl,
    cancelUrl,
    status: normalizeStatus(resp.status),
    images: resp.images,
    video: resp.video,
  }
}

export async function pollHiggsfieldStatus(
  credentials: string,
  statusUrl: string,
): Promise<{
  status: StudioJobStatus
  images?: Array<{ url: string }>
  video?: { url: string }
  error?: string
}> {
  if (!isAllowedHiggsfieldApiUrl(statusUrl)) {
    throw new Error('Disallowed status URL host')
  }

  const res = await fetch(statusUrl, {
    method: 'GET',
    headers: {
      Authorization: `Key ${credentials}`,
      Accept: 'application/json',
    },
  })

  if (!res.ok) {
    return {
      status: 'failed',
      error: `Status check returned HTTP ${res.status}`,
    }
  }

  const data = (await res.json()) as {
    status?: string
    images?: Array<{ url: string }>
    video?: { url: string }
    error?: string
    detail?: string
  }

  return {
    status: normalizeStatus(data.status),
    images: data.images,
    video: data.video,
    error: data.error || data.detail,
  }
}

export async function cancelHiggsfieldJob(
  credentials: string,
  cancelUrl: string,
): Promise<boolean> {
  if (!isAllowedHiggsfieldApiUrl(cancelUrl)) {
    throw new Error('Disallowed cancel URL host')
  }
  const res = await fetch(cancelUrl, {
    method: 'POST',
    headers: {
      Authorization: `Key ${credentials}`,
      Accept: 'application/json',
    },
  })
  return res.ok
}

function normalizeStatus(status?: string): StudioJobStatus {
  switch (status) {
    case 'queued':
    case 'pending':
      return 'queued'
    case 'in_progress':
    case 'processing':
    case 'running':
      return 'in_progress'
    case 'completed':
    case 'succeeded':
      return 'completed'
    case 'nsfw':
      return 'nsfw'
    case 'failed':
    case 'cancelled':
    case 'canceled':
    default:
      return status === undefined ? 'queued' : 'failed'
  }
}

export function validateDownloadUrl(rawUrl: string): boolean {
  return isAllowedHiggsfieldMediaUrl(rawUrl)
}

export function jsonError(message: string, status: number): Response {
  return Response.json({ error: message }, { status })
}

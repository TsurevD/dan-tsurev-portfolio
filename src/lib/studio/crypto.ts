import type { StudioAuthMode } from './types'

export const STUDIO_COOKIE_NAME = 'dt_hf_session'
const SESSION_TTL_SECONDS = 60 * 60 * 12 // 12 hours

export interface StudioSessionPayload {
  mode: StudioAuthMode
  /** Present only when mode === 'user_key' (encrypted inside the cookie, never sent to client JS). */
  credentials?: string
  keyHint?: string
  exp: number
}

const encoder = new TextEncoder()
const decoder = new TextDecoder()

function toBase64Url(bytes: Uint8Array): string {
  let binary = ''
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]!)
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(value: string): Uint8Array {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((value.length + 3) % 4)
  const binary = atob(padded)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

async function deriveAesKey(sessionSecret: string): Promise<CryptoKey> {
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(sessionSecret))
  return crypto.subtle.importKey('raw', digest, { name: 'AES-GCM', length: 256 }, false, [
    'encrypt',
    'decrypt',
  ])
}

/**
 * Constant-time string comparison using SHA-256 digests so length differences do not leak timing info.
 */
export async function constantTimeSecretEqual(a: string, b: string): Promise<boolean> {
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest('SHA-256', encoder.encode(a)),
    crypto.subtle.digest('SHA-256', encoder.encode(b)),
  ])
  const subtleWithTiming = crypto.subtle as SubtleCrypto & {
    timingSafeEqual?: (x: BufferSource, y: BufferSource) => boolean
  }
  if (typeof subtleWithTiming.timingSafeEqual === 'function') {
    return subtleWithTiming.timingSafeEqual(hashA, hashB)
  }
  const viewA = new Uint8Array(hashA)
  const viewB = new Uint8Array(hashB)
  if (viewA.length !== viewB.length) return false
  let diff = 0
  for (let i = 0; i < viewA.length; i += 1) {
    diff |= viewA[i]! ^ viewB[i]!
  }
  return diff === 0
}

export function maskKeyId(keyId: string): string {
  const clean = keyId.trim()
  if (clean.length <= 6) return '••••'
  return `${clean.slice(0, 3)}••••${clean.slice(-4)}`
}

export async function sealSessionCookie(
  payload: Omit<StudioSessionPayload, 'exp'>,
  sessionSecret: string,
): Promise<string> {
  const key = await deriveAesKey(sessionSecret)
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const full: StudioSessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  }
  const ciphertext = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    encoder.encode(JSON.stringify(full)),
  )
  return `v1.${toBase64Url(iv)}.${toBase64Url(new Uint8Array(ciphertext))}`
}

export async function openSessionCookie(
  token: string,
  sessionSecret: string,
): Promise<StudioSessionPayload | null> {
  try {
    const parts = token.split('.')
    if (parts.length !== 3 || parts[0] !== 'v1') return null
    const iv = fromBase64Url(parts[1]!)
    const data = fromBase64Url(parts[2]!)
    const key = await deriveAesKey(sessionSecret)
    const plaintext = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: iv as BufferSource },
      key,
      data as BufferSource,
    )
    const parsed = JSON.parse(decoder.decode(plaintext)) as Partial<StudioSessionPayload>
    if (!parsed || typeof parsed.exp !== 'number' || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null
    }
    if (parsed.mode !== 'owner' && parsed.mode !== 'user_key') return null
    if (parsed.mode === 'user_key' && (typeof parsed.credentials !== 'string' || !parsed.credentials.includes(':'))) {
      return null
    }
    return parsed as StudioSessionPayload
  } catch {
    return null
  }
}

export function readCookieFromRequest(request: Request, name: string): string | null {
  const header = request.headers.get('cookie')
  if (!header) return null
  const pairs = header.split(';')
  for (const raw of pairs) {
    const idx = raw.indexOf('=')
    if (idx === -1) continue
    const key = raw.slice(0, idx).trim()
    if (key === name) {
      return decodeURIComponent(raw.slice(idx + 1).trim())
    }
  }
  return null
}

export function buildSetSessionCookie(value: string, request: Request): string {
  const url = new URL(request.url)
  const isSecure = url.protocol === 'https:'
  return [
    `${STUDIO_COOKIE_NAME}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${SESSION_TTL_SECONDS}`,
    ...(isSecure ? ['Secure'] : []),
  ].join('; ')
}

export function buildClearSessionCookie(request: Request): string {
  const url = new URL(request.url)
  const isSecure = url.protocol === 'https:'
  return [
    `${STUDIO_COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    'Max-Age=0',
    ...(isSecure ? ['Secure'] : []),
  ].join('; ')
}

/**
 * Prevent SSRF by ensuring status/cancel URLs strictly target Higgsfield's HTTPS API hosts.
 */
export function isAllowedHiggsfieldApiUrl(rawUrl: string): boolean {
  try {
    const u = new URL(rawUrl)
    if (u.protocol !== 'https:') return false
    const host = u.hostname.toLowerCase()
    return host === 'api.higgsfield.ai' || host === 'platform.higgsfield.ai'
  } catch {
    return false
  }
}

/**
 * Restrict server-proxied media downloads strictly to HTTPS Higgsfield media / CDN domains.
 */
export function isAllowedHiggsfieldMediaUrl(rawUrl: string): boolean {
  try {
    const u = new URL(rawUrl)
    if (u.protocol !== 'https:') return false
    const host = u.hostname.toLowerCase()
    return (
      host.endsWith('.higgsfield.ai') ||
      host === 'higgsfield.ai' ||
      host.endsWith('.cloudfront.net') ||
      host.endsWith('.amazonaws.com') ||
      host.endsWith('.r2.cloudflarestorage.com')
    )
  } catch {
    return false
  }
}

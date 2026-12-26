import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  Calculator,
  Download,
  Film,
  Image as ImageIcon,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react'
import { VERIFIED_LINKS, type SiteCopy } from '@/data/content'
import { HIGGSFIELD_MODELS, type StudioMediaKind } from '@/lib/studio/models'
import type {
  StudioEstimateResult,
  StudioJobRecord,
  StudioSessionStatus,
  StudioUsageSummary,
} from '@/lib/studio/types'

const HISTORY_STORAGE_KEY = 'dt_higgsfield_history_v1'

function loadHistory(): StudioJobRecord[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed.slice(0, 30) as StudioJobRecord[]) : []
  } catch {
    return []
  }
}

function saveHistory(items: StudioJobRecord[]) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items.slice(0, 30)))
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function HiggsfieldLab({ copy }: { copy: SiteCopy['studio'] }) {
  const [session, setSession] = useState<StudioSessionStatus | null>(null)
  const [authTab, setAuthTab] = useState<'owner' | 'key'>('key')
  const [ownerPassphrase, setOwnerPassphrase] = useState('')
  const [keyId, setKeyId] = useState('')
  const [keySecret, setKeySecret] = useState('')
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState<string | null>(null)

  const [usage, setUsage] = useState<StudioUsageSummary | null>(null)
  const [usageLoading, setUsageLoading] = useState(false)
  const [usageError, setUsageError] = useState<string | null>(null)

  const [kind, setKind] = useState<StudioMediaKind>('image')
  const [selectedModelId, setSelectedModelId] = useState<string>(HIGGSFIELD_MODELS[0]!.id)
  const [prompt, setPrompt] = useState('')
  const [aspectRatio, setAspectRatio] = useState('16:9')
  const [duration, setDuration] = useState<number>(5)
  const [resolution, setResolution] = useState<string>('720p')

  const [estimate, setEstimate] = useState<StudioEstimateResult | null>(null)
  const [estimating, setEstimating] = useState(false)
  const [estimateError, setEstimateError] = useState<string | null>(null)

  const [submitting, setSubmitting] = useState(false)
  const [genError, setGenError] = useState<string | null>(null)

  const [history, setHistory] = useState<StudioJobRecord[]>([])
  const [activePreviewId, setActivePreviewId] = useState<string | null>(null)

  const filteredModels = useMemo(
    () => HIGGSFIELD_MODELS.filter((m) => m.kind === kind),
    [kind],
  )
  const currentModel = useMemo(
    () => filteredModels.find((m) => m.id === selectedModelId) ?? filteredModels[0]!,
    [filteredModels, selectedModelId],
  )

  useEffect(() => {
    const first = filteredModels[0]
    if (first && !filteredModels.some((m) => m.id === selectedModelId)) {
      setSelectedModelId(first.id)
      setAspectRatio(first.defaultAspectRatio)
      if (first.defaultDuration) setDuration(first.defaultDuration)
      if (first.defaultResolution) setResolution(first.defaultResolution)
      setEstimate(null)
    }
  }, [filteredModels, selectedModelId])

  useEffect(() => {
    setHistory(loadHistory())
  }, [])

  useEffect(() => {
    saveHistory(history)
  }, [history])

  const fetchSession = useCallback(async () => {
    try {
      const res = await fetch('/api/studio/session', { credentials: 'same-origin' })
      if (!res.ok) return
      const data = (await res.json()) as StudioSessionStatus
      setSession(data)
      if (data.ownerModeAvailable) {
        setAuthTab((prev) => (prev === 'key' ? 'owner' : prev))
      }
    } catch {
      setSession({
        authenticated: false,
        ownerModeAvailable: false,
        encryptionReady: false,
      })
    }
  }, [])

  const fetchUsage = useCallback(async () => {
    setUsageLoading(true)
    setUsageError(null)
    try {
      const res = await fetch('/api/studio/usage?timeframe=30d', { credentials: 'same-origin' })
      const data = (await res.json()) as StudioUsageSummary & { error?: string }
      if (!res.ok) {
        setUsageError(data.error ?? `HTTP ${res.status}`)
        return
      }
      setUsage(data)
    } catch (err) {
      setUsageError(err instanceof Error ? err.message : 'Unable to fetch usage')
    } finally {
      setUsageLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchSession()
  }, [fetchSession])

  useEffect(() => {
    if (session?.authenticated) {
      void fetchUsage()
    } else {
      setUsage(null)
    }
  }, [session?.authenticated, fetchUsage])

  // Poll active queued / in_progress jobs while authenticated
  useEffect(() => {
    if (!session?.authenticated) return
    const pending = history.filter((j) => j.status === 'queued' || j.status === 'in_progress')
    if (pending.length === 0) return

    let cancelled = false
    const poll = async () => {
      for (const job of pending) {
        if (cancelled) return
        try {
          const params = new URLSearchParams({
            requestId: job.requestId,
            statusUrl: job.statusUrl,
          })
          const res = await fetch(`/api/studio/status?${params.toString()}`, {
            credentials: 'same-origin',
          })
          if (!res.ok) continue
          const data = (await res.json()) as {
            status: StudioJobRecord['status']
            images?: Array<{ url: string }>
            video?: { url: string }
            error?: string
          }
          if (cancelled) return
          setHistory((prev) =>
            prev.map((item) =>
              item.requestId === job.requestId
                ? {
                    ...item,
                    status: data.status,
                    images: data.images ?? item.images,
                    video: data.video ?? item.video,
                    error: data.error,
                    completedAt:
                      data.status === 'completed' || data.status === 'failed' || data.status === 'nsfw'
                        ? item.completedAt ?? new Date().toISOString()
                        : undefined,
                  }
                : item,
            ),
          )
        } catch {
          // Will retry on next tick
        }
      }
    }

    const timer = window.setInterval(() => {
      void poll()
    }, 3500)
    void poll()

    return () => {
      cancelled = true
      window.clearInterval(timer)
    }
  }, [history, session?.authenticated])

  const handleOwnerLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthLoading(true)
    setAuthError(null)
    try {
      const res = await fetch('/api/studio/auth/owner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ passphrase: ownerPassphrase }),
      })
      const data = (await res.json()) as { error?: string } & Partial<StudioSessionStatus>
      if (!res.ok) {
        setAuthError(data.error ?? 'Authentication failed')
        return
      }
      setOwnerPassphrase('')
      await fetchSession()
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Network error')
    } finally {
      setAuthLoading(false)
    }
  }

  const handleKeyLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthLoading(true)
    setAuthError(null)
    try {
      const res = await fetch('/api/studio/auth/key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ keyId: keyId.trim(), keySecret: keySecret.trim() }),
      })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) {
        setAuthError(data.error ?? 'Verification failed')
        return
      }
      setKeyId('')
      setKeySecret('')
      await fetchSession()
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Network error')
    } finally {
      setAuthLoading(false)
    }
  }

  const handleLogout = async () => {
    await fetch('/api/studio/auth/logout', { method: 'POST', credentials: 'same-origin' })
    setUsage(null)
    await fetchSession()
  }

  const handleEstimate = async () => {
    if (!prompt.trim()) return
    setEstimating(true)
    setEstimateError(null)
    try {
      const res = await fetch('/api/studio/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          modelId: currentModel.id,
          prompt: prompt.trim(),
          aspectRatio,
          duration: currentModel.durations ? duration : undefined,
          resolution: currentModel.resolutions ? resolution : undefined,
        }),
      })
      const data = (await res.json()) as StudioEstimateResult & { error?: string }
      if (!res.ok) {
        setEstimateError(data.error ?? `HTTP ${res.status}`)
        return
      }
      setEstimate(data)
    } catch (err) {
      setEstimateError(err instanceof Error ? err.message : 'Unable to estimate cost')
    } finally {
      setEstimating(false)
    }
  }

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!prompt.trim()) return
    setSubmitting(true)
    setGenError(null)
    try {
      const res = await fetch('/api/studio/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          modelId: currentModel.id,
          prompt: prompt.trim(),
          aspectRatio,
          duration: currentModel.durations ? duration : undefined,
          resolution: currentModel.resolutions ? resolution : undefined,
        }),
      })
      const data = (await res.json()) as StudioJobRecord & { error?: string }
      if (!res.ok) {
        setGenError(data.error ?? `HTTP ${res.status}`)
        return
      }
      setHistory((prev) => [data, ...prev])
      setActivePreviewId(data.requestId)
      setEstimate(null)
    } catch (err) {
      setGenError(err instanceof Error ? err.message : 'Generation request failed')
    } finally {
      setSubmitting(false)
    }
  }

  const handleCancelJob = async (job: StudioJobRecord) => {
    if (!job.cancelUrl) return
    try {
      await fetch('/api/studio/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ cancelUrl: job.cancelUrl }),
      })
      setHistory((prev) =>
        prev.map((item) =>
          item.requestId === job.requestId ? { ...item, status: 'failed', error: 'Cancelled' } : item,
        ),
      )
    } catch {
      // Leave status unchanged if cancel call fails
    }
  }

  const activeJob =
    history.find((item) => item.requestId === activePreviewId) ?? history[0] ?? null

  const getMediaUrl = (job: StudioJobRecord | null) =>
    job?.video?.url ?? job?.images?.[0]?.url ?? null

  const activeMediaUrl = getMediaUrl(activeJob)

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-[#397BFF]/25 bg-[#0C0F18]/90 shadow-[0_32px_120px_rgba(12,24,64,0.5)]">
      {/* Top chrome bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-white/[0.02] px-6 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#245BFF]/20 text-[#8EB4FF]">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <div className="font-display text-sm font-semibold tracking-[0.06em] text-[#F5F7FF]">
              {copy.title}
            </div>
            <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#9296A5]">
              {copy.sdkDisclosure.toUpperCase()}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {session?.authenticated ? (
            <>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#397BFF]/40 bg-[#245BFF]/15 px-3.5 py-1.5 font-mono-tech text-[11px] text-[#BBD2FF]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#397BFF]" />
                <span>
                  {session.mode === 'owner' ? copy.connectedAsOwner : copy.connectedAsKey}
                  {session.keyHint ? ` (${session.keyHint})` : ''}
                </span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3.5 py-1.5 text-xs text-[#C9CFE0] transition hover:border-white/35 hover:text-[#F5F7FF]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{copy.disconnectBtn}</span>
              </button>
            </>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono-tech text-[11px] text-[#9296A5]">
              <Lock className="h-3.5 w-3.5" />
              <span>SERVER-AUTH REQUIRED</span>
            </span>
          )}
        </div>
      </div>

      {!session?.authenticated ? (
        <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-bold text-[#F5F7FF] sm:text-3xl">
              {copy.connectTitle}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#9296A5]">{copy.connectSubtitle}</p>
            <div className="mt-6 rounded-2xl border border-[#397BFF]/20 bg-[#0D1326]/55 p-5">
              <div className="font-mono-tech text-[11px] tracking-[0.16em] text-[#8EB4FF]">
                {copy.creditsTitle.toUpperCase()}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#C9CFE0]">
                {copy.creditsExplanation}
              </p>
              <a
                href={VERIFIED_LINKS.higgsfieldConsole}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#8EB4FF] transition hover:text-[#F5F7FF]"
              >
                <span>{copy.manageBalanceLink}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-[#9296A5]/85">{copy.authNote}</p>
          </div>

          <div className="lg:col-span-7">
            <div className="glass-panel rounded-2xl p-6 sm:p-7">
              {session && !session.encryptionReady && (
                <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-500/10 p-3.5 text-xs text-amber-100">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <span>{copy.encryptionMissingWarning}</span>
                </div>
              )}

              <div className="mb-6 flex rounded-full border border-white/10 bg-[#09090D] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('owner')
                    setAuthError(null)
                  }}
                  className={`flex-1 whitespace-nowrap rounded-full px-3 py-2 text-[11px] font-medium transition sm:px-4 sm:text-xs ${
                    authTab === 'owner'
                      ? 'bg-[#245BFF] text-[#F5F7FF]'
                      : 'text-[#9296A5] hover:text-[#F5F7FF]'
                  }`}
                >
                  {copy.ownerModeTab}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('key')
                    setAuthError(null)
                  }}
                  className={`flex-1 whitespace-nowrap rounded-full px-3 py-2 text-[11px] font-medium transition sm:px-4 sm:text-xs ${
                    authTab === 'key'
                      ? 'bg-[#245BFF] text-[#F5F7FF]'
                      : 'text-[#9296A5] hover:text-[#F5F7FF]'
                  }`}
                >
                  {copy.apiKeyTab}
                </button>
              </div>

              {authTab === 'owner' ? (
                session?.ownerModeAvailable ? (
                  <form onSubmit={handleOwnerLogin} className="space-y-4">
                    <div>
                      <label
                        htmlFor="hf-owner-pass"
                        className="mb-1.5 block font-mono-tech text-[11px] tracking-[0.14em] text-[#9296A5]"
                      >
                        {copy.ownerPassphraseLabel.toUpperCase()}
                      </label>
                      <input
                        id="hf-owner-pass"
                        type="password"
                        required
                        autoComplete="current-password"
                        value={ownerPassphrase}
                        onChange={(e) => setOwnerPassphrase(e.target.value)}
                        placeholder={copy.ownerPassphrasePlaceholder}
                        className="w-full rounded-xl border border-white/12 bg-[#09090D] px-4 py-3 text-sm text-[#F5F7FF] placeholder:text-[#9296A5]/50 focus:border-[#397BFF] focus:outline-none"
                      />
                    </div>
                    {authError && (
                      <div className="flex items-start gap-2 rounded-xl border border-red-400/35 bg-red-500/10 p-3 text-xs text-red-200">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{authError}</span>
                      </div>
                    )}
                    <button
                      type="submit"
                      disabled={authLoading}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#245BFF] px-6 py-3 text-sm font-semibold text-[#F5F7FF] shadow-[0_0_24px_rgba(36,91,255,0.4)] transition hover:bg-[#397BFF] disabled:opacity-60"
                    >
                      {authLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <KeyRound className="h-4 w-4" />
                      )}
                      <span>{authLoading ? copy.connecting : copy.ownerUnlockBtn}</span>
                    </button>
                  </form>
                ) : (
                  <div className="rounded-xl border border-white/10 bg-[#09090D]/80 p-5 text-sm leading-relaxed text-[#9296A5]">
                    {copy.ownerUnavailable}
                  </div>
                )
              ) : (
                <form onSubmit={handleKeyLogin} className="space-y-4">
                  <div>
                    <label
                      htmlFor="hf-key-id"
                      className="mb-1.5 block font-mono-tech text-[11px] tracking-[0.14em] text-[#9296A5]"
                    >
                      {copy.keyIdLabel.toUpperCase()}
                    </label>
                    <input
                      id="hf-key-id"
                      type="text"
                      required
                      autoComplete="off"
                      value={keyId}
                      onChange={(e) => setKeyId(e.target.value)}
                      placeholder="KEY_ID from open.higgsfield.ai"
                      className="w-full rounded-xl border border-white/12 bg-[#09090D] px-4 py-3 font-mono-tech text-xs text-[#F5F7FF] placeholder:text-[#9296A5]/50 focus:border-[#397BFF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="hf-key-secret"
                      className="mb-1.5 block font-mono-tech text-[11px] tracking-[0.14em] text-[#9296A5]"
                    >
                      {copy.keySecretLabel.toUpperCase()}
                    </label>
                    <input
                      id="hf-key-secret"
                      type="password"
                      required
                      autoComplete="off"
                      value={keySecret}
                      onChange={(e) => setKeySecret(e.target.value)}
                      placeholder="••••••••••••••••"
                      className="w-full rounded-xl border border-white/12 bg-[#09090D] px-4 py-3 font-mono-tech text-xs text-[#F5F7FF] placeholder:text-[#9296A5]/50 focus:border-[#397BFF] focus:outline-none"
                    />
                  </div>
                  {authError && (
                    <div className="flex items-start gap-2 rounded-xl border border-red-400/35 bg-red-500/10 p-3 text-xs text-red-200">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={authLoading || !session?.encryptionReady}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#245BFF] px-6 py-3 text-sm font-semibold text-[#F5F7FF] shadow-[0_0_24px_rgba(36,91,255,0.4)] transition hover:bg-[#397BFF] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {authLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ShieldCheck className="h-4 w-4" />
                    )}
                    <span>{authLoading ? copy.connecting : copy.connectKeyBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-6 border-b border-white/10 p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
            {/* Usage / Credits telemetry */}
            <div className="rounded-2xl border border-white/10 bg-[#09090D]/80 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8EB4FF]">
                  {copy.creditsTitle.toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={() => void fetchUsage()}
                  disabled={usageLoading}
                  className="inline-flex items-center gap-1 text-[11px] text-[#9296A5] transition hover:text-[#F5F7FF]"
                >
                  <RefreshCw className={`h-3 w-3 ${usageLoading ? 'animate-spin' : ''}`} />
                  <span>{copy.refreshUsage}</span>
                </button>
              </div>
              {usageError ? (
                <p className="mt-2 text-xs text-red-300">{usageError}</p>
              ) : (
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/6 bg-white/[0.02] p-3">
                    <div className="text-[10px] text-[#9296A5]">{copy.usageCompleted}</div>
                    <div className="font-display mt-1 text-xl font-semibold tabular-nums text-[#F5F7FF]">
                      {usage?.completedCount !== null && usage?.completedCount !== undefined
                        ? usage.completedCount
                        : '—'}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/6 bg-white/[0.02] p-3">
                    <div className="text-[10px] text-[#9296A5]">{copy.usageEstimatedUsd}</div>
                    <div className="font-display mt-1 text-xl font-semibold tabular-nums text-[#F5F7FF]">
                      {usage?.estimatedUsd !== null && usage?.estimatedUsd !== undefined
                        ? `$${usage.estimatedUsd.toFixed(2)}`
                        : '—'}
                    </div>
                  </div>
                </div>
              )}
              <a
                href={VERIFIED_LINKS.higgsfieldConsole}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-[11px] text-[#8EB4FF] hover:text-[#F5F7FF]"
              >
                <span>{copy.manageBalanceLink}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            {/* Mode Switch */}
            <div className="flex rounded-full border border-white/10 bg-[#09090D] p-1">
              <button
                type="button"
                onClick={() => setKind('image')}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full py-2.5 text-xs font-medium transition ${
                  kind === 'image'
                    ? 'bg-[#245BFF] text-[#F5F7FF]'
                    : 'text-[#9296A5] hover:text-[#F5F7FF]'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                <span>{copy.modeImage}</span>
              </button>
              <button
                type="button"
                onClick={() => setKind('video')}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full py-2.5 text-xs font-medium transition ${
                  kind === 'video'
                    ? 'bg-[#245BFF] text-[#F5F7FF]'
                    : 'text-[#9296A5] hover:text-[#F5F7FF]'
                }`}
              >
                <Film className="h-3.5 w-3.5" />
                <span>{copy.modeVideo}</span>
              </button>
            </div>

            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label
                  htmlFor="hf-model"
                  className="mb-1.5 block font-mono-tech text-[10px] tracking-[0.16em] text-[#9296A5]"
                >
                  {copy.modelLabel.toUpperCase()}
                </label>
                <select
                  id="hf-model"
                  value={currentModel.id}
                  onChange={(e) => {
                    const next = filteredModels.find((m) => m.id === e.target.value)
                    if (next) {
                      setSelectedModelId(next.id)
                      setAspectRatio(next.defaultAspectRatio)
                      if (next.defaultDuration) setDuration(next.defaultDuration)
                      if (next.defaultResolution) setResolution(next.defaultResolution)
                      setEstimate(null)
                    }
                  }}
                  className="w-full rounded-xl border border-white/12 bg-[#09090D] px-3.5 py-2.5 text-sm text-[#F5F7FF] focus:border-[#397BFF] focus:outline-none"
                >
                  {filteredModels.map((m) => (
                    <option key={m.id} value={m.id} className="bg-[#0C0F18]">
                      {m.label} — {m.provider}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-[#9296A5]">{currentModel.description}</p>
              </div>

              <div>
                <label
                  htmlFor="hf-prompt"
                  className="mb-1.5 block font-mono-tech text-[10px] tracking-[0.16em] text-[#9296A5]"
                >
                  {copy.promptLabel.toUpperCase()}
                </label>
                <textarea
                  id="hf-prompt"
                  rows={4}
                  required
                  value={prompt}
                  onChange={(e) => {
                    setPrompt(e.target.value)
                    setEstimate(null)
                  }}
                  placeholder={copy.promptPlaceholder}
                  className="w-full resize-none rounded-xl border border-white/12 bg-[#09090D] px-3.5 py-3 text-sm leading-relaxed text-[#F5F7FF] placeholder:text-[#9296A5]/50 focus:border-[#397BFF] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="hf-aspect"
                    className="mb-1 block font-mono-tech text-[10px] tracking-[0.14em] text-[#9296A5]"
                  >
                    {copy.aspectRatioLabel.toUpperCase()}
                  </label>
                  <select
                    id="hf-aspect"
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value)}
                    className="w-full rounded-lg border border-white/12 bg-[#09090D] px-2.5 py-2 text-xs text-[#F5F7FF]"
                  >
                    {currentModel.aspectRatios.map((ar) => (
                      <option key={ar} value={ar} className="bg-[#0C0F18]">
                        {ar}
                      </option>
                    ))}
                  </select>
                </div>

                {currentModel.durations && (
                  <div>
                    <label
                      htmlFor="hf-duration"
                      className="mb-1 block font-mono-tech text-[10px] tracking-[0.14em] text-[#9296A5]"
                    >
                      {copy.durationLabel.toUpperCase()}
                    </label>
                    <select
                      id="hf-duration"
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                      className="w-full rounded-lg border border-white/12 bg-[#09090D] px-2.5 py-2 text-xs text-[#F5F7FF]"
                    >
                      {currentModel.durations.map((d) => (
                        <option key={d} value={d} className="bg-[#0C0F18]">
                          {d}s
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {currentModel.resolutions && (
                  <div>
                    <label
                      htmlFor="hf-resolution"
                      className="mb-1 block font-mono-tech text-[10px] tracking-[0.14em] text-[#9296A5]"
                    >
                      {copy.resolutionLabel.toUpperCase()}
                    </label>
                    <select
                      id="hf-resolution"
                      value={resolution}
                      onChange={(e) => setResolution(e.target.value)}
                      className="w-full rounded-lg border border-white/12 bg-[#09090D] px-2.5 py-2 text-xs text-[#F5F7FF]"
                    >
                      {currentModel.resolutions.map((res) => (
                        <option key={res} value={res} className="bg-[#0C0F18]">
                          {res}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {(estimate || estimateError) && (
                <div
                  className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                    estimateError
                      ? 'border-red-400/35 bg-red-500/10 text-red-200'
                      : 'border-[#397BFF]/30 bg-[#245BFF]/10 text-[#DCE7FF]'
                  }`}
                >
                  {estimateError ? (
                    estimateError
                  ) : (
                    <span>
                      {copy.estimatedCostLabel}:{' '}
                      <strong className="font-mono-tech">
                        {estimate?.usd ? `$${estimate.usd}` : JSON.stringify(estimate?.raw)}
                      </strong>
                    </span>
                  )}
                </div>
              )}

              {genError && (
                <div className="flex items-start gap-2 rounded-xl border border-red-400/35 bg-red-500/10 p-3 text-xs text-red-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{genError}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => void handleEstimate()}
                  disabled={estimating || !prompt.trim()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 px-4 py-3 text-xs font-medium text-[#DCE2F2] transition hover:border-[#397BFF]/60 disabled:opacity-50"
                >
                  {estimating ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Calculator className="h-3.5 w-3.5" />
                  )}
                  <span>{estimating ? copy.estimating : copy.estimateBtn}</span>
                </button>
                <button
                  type="submit"
                  disabled={submitting || !prompt.trim()}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#245BFF] px-5 py-3 text-xs font-semibold text-[#F5F7FF] shadow-[0_0_24px_rgba(36,91,255,0.45)] transition hover:bg-[#397BFF] disabled:opacity-50"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  <span>{submitting ? copy.submitting : copy.generateBtn}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Preview & History Column */}
          <div className="flex flex-col p-6 sm:p-8 lg:col-span-7">
            <div className="relative flex min-h-[300px] flex-1 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#07080D]">
              {activeJob && activeMediaUrl ? (
                activeJob.kind === 'video' && activeJob.video?.url ? (
                  <video
                    src={activeJob.video.url}
                    controls
                    playsInline
                    className="max-h-[420px] w-full object-contain"
                  />
                ) : (
                  <img
                    src={activeMediaUrl}
                    alt={activeJob.prompt}
                    className="max-h-[420px] w-full object-contain"
                  />
                )
              ) : activeJob && (activeJob.status === 'queued' || activeJob.status === 'in_progress') ? (
                <div className="flex flex-col items-center gap-3 p-8 text-center">
                  <Loader2 className="h-8 w-8 animate-spin text-[#397BFF]" />
                  <div className="font-display text-base font-medium text-[#F5F7FF]">
                    {copy.statusLabels[activeJob.status]}
                  </div>
                  <div className="max-w-sm text-xs text-[#9296A5]">{activeJob.prompt}</div>
                  {activeJob.cancelUrl && (
                    <button
                      type="button"
                      onClick={() => void handleCancelJob(activeJob)}
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-[#C9CFE0] hover:border-red-400/50 hover:text-red-200"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      <span>{copy.cancelBtn}</span>
                    </button>
                  )}
                </div>
              ) : activeJob && (activeJob.status === 'failed' || activeJob.status === 'nsfw') ? (
                <div className="flex flex-col items-center gap-2 p-8 text-center text-red-200">
                  <AlertCircle className="h-7 w-7" />
                  <div className="text-sm font-medium">{copy.statusLabels[activeJob.status]}</div>
                  {activeJob.error && <div className="max-w-sm text-xs text-[#9296A5]">{activeJob.error}</div>}
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 p-8 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#397BFF]/25 bg-[#245BFF]/10 text-[#8EB4FF]">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <p className="max-w-sm text-xs leading-relaxed text-[#9296A5]">
                    {copy.historyEmpty}
                  </p>
                </div>
              )}
            </div>

            {activeJob && activeMediaUrl && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-medium text-[#F5F7FF]">
                    {activeJob.prompt}
                  </div>
                  <div className="font-mono-tech mt-0.5 text-[10px] text-[#9296A5]">
                    {activeJob.modelLabel} · {activeJob.aspectRatio}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={activeMediaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs text-[#F5F7FF] hover:border-[#397BFF]"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    <span>{copy.openFullBtn}</span>
                  </a>
                  <a
                    href={`/api/studio/download?url=${encodeURIComponent(activeMediaUrl)}&kind=${activeJob.kind}`}
                    className="inline-flex items-center gap-1 rounded-full bg-[#245BFF] px-3.5 py-1.5 text-xs font-medium text-[#F5F7FF] hover:bg-[#397BFF]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{copy.downloadBtn}</span>
                  </a>
                </div>
              </div>
            )}

            {/* History strip */}
            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#9296A5]">
                  {copy.historyTitle.toUpperCase()} ({history.length})
                </span>
                {history.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setHistory([])
                      setActivePreviewId(null)
                    }}
                    className="inline-flex items-center gap-1 text-[11px] text-[#9296A5] hover:text-red-300"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>{copy.clearHistory}</span>
                  </button>
                )}
              </div>

              {history.length > 0 && (
                <div className="studio-scroll flex gap-3 overflow-x-auto pb-2">
                  {history.map((item) => {
                    const url = getMediaUrl(item)
                    const selected = activeJob?.requestId === item.requestId
                    return (
                      <button
                        key={item.requestId}
                        type="button"
                        onClick={() => setActivePreviewId(item.requestId)}
                        className={`group relative h-20 w-28 shrink-0 overflow-hidden rounded-xl border text-left transition ${
                          selected
                            ? 'border-[#397BFF] ring-1 ring-[#397BFF]/50'
                            : 'border-white/10 hover:border-white/30'
                        }`}
                      >
                        {url && item.kind === 'image' ? (
                          <img src={url} alt={item.prompt} className="h-full w-full object-cover" />
                        ) : (
                          <div className="flex h-full w-full flex-col justify-between bg-[#09090D] p-2">
                            <span className="font-mono-tech text-[9px] text-[#8EB4FF]">
                              {item.kind.toUpperCase()}
                            </span>
                            <span className="truncate text-[10px] text-[#DCE2F2]">
                              {copy.statusLabels[item.status]}
                            </span>
                          </div>
                        )}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  Download,
  Loader2,
  LogOut,
  RefreshCw,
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
    // Ignore storage quota errors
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
          // Retry on next tick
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
      // Keep current state if cancel request fails
    }
  }

  const activeJob =
    history.find((item) => item.requestId === activePreviewId) ?? history[0] ?? null
  const getMediaUrl = (job: StudioJobRecord | null) =>
    job?.video?.url ?? job?.images?.[0]?.url ?? null
  const activeMediaUrl = getMediaUrl(activeJob)

  return (
    <div className="surface-matte overflow-hidden rounded-xl">
      {/* Minimalist console top bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 sm:px-7">
        <div className="flex items-center gap-3">
          <span
            className={`h-2 w-2 rounded-full ${
              session?.authenticated ? 'bg-emerald-400' : 'bg-[#9296A5]/60'
            }`}
          />
          <span className="font-mono-tech text-xs text-[#C9CFE0]">{copy.sdkDisclosure}</span>
        </div>

        <div className="flex items-center gap-3">
          {session?.authenticated ? (
            <>
              <span className="font-mono-tech text-xs text-[#F5F7FF]">
                {session.mode === 'owner' ? copy.connectedAsOwner : copy.connectedAsKey}
                {session.keyHint ? ` · ${session.keyHint}` : ''}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/12 px-2.5 py-1 text-xs text-[#9296A5] transition hover:border-white/25 hover:text-[#F5F7FF]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{copy.disconnectBtn}</span>
              </button>
            </>
          ) : (
            <span className="font-mono-tech text-xs text-[#9296A5]">{copy.statusLocked}</span>
          )}
        </div>
      </div>

      {!session?.authenticated ? (
        <div className="grid divide-y divide-white/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#F5F7FF] sm:text-2xl">
                {copy.connectTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9296A5]">
                {copy.connectSubtitle}
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5">
              <div className="font-mono-tech text-[11px] text-[#9296A5]">{copy.creditsTitle}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C9CFE0]/85">
                {copy.creditsExplanation}
              </p>
              <a
                href={VERIFIED_LINKS.higgsfieldConsole}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#F5F7FF] underline decoration-white/25 underline-offset-4 transition hover:decoration-[#397BFF]"
              >
                <span>{copy.manageBalanceLink}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:col-span-7">
            {session && !session.encryptionReady && (
              <div className="mb-5 flex items-start gap-2.5 rounded-lg border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-100">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>{copy.encryptionMissingWarning}</span>
              </div>
            )}

            <div className="mb-6 inline-flex rounded-lg border border-white/10 bg-[#09090D] p-1">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('key')
                  setAuthError(null)
                }}
                className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition ${
                  authTab === 'key'
                    ? 'bg-white/12 text-[#F5F7FF]'
                    : 'text-[#9296A5] hover:text-[#F5F7FF]'
                }`}
              >
                {copy.apiKeyTab}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('owner')
                  setAuthError(null)
                }}
                className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition ${
                  authTab === 'owner'
                    ? 'bg-white/12 text-[#F5F7FF]'
                    : 'text-[#9296A5] hover:text-[#F5F7FF]'
                }`}
              >
                {copy.ownerModeTab}
              </button>
            </div>

            {authTab === 'owner' ? (
              session?.ownerModeAvailable ? (
                <form onSubmit={handleOwnerLogin} className="max-w-md space-y-4">
                  <div>
                    <label htmlFor="hf-owner-pass" className="mb-1.5 block text-xs text-[#9296A5]">
                      {copy.ownerPassphraseLabel}
                    </label>
                    <input
                      id="hf-owner-pass"
                      type="password"
                      required
                      autoComplete="current-password"
                      value={ownerPassphrase}
                      onChange={(e) => setOwnerPassphrase(e.target.value)}
                      placeholder={copy.ownerPassphrasePlaceholder}
                      className="w-full rounded-lg border border-white/12 bg-[#09090D] px-3.5 py-2.5 text-sm text-[#F5F7FF] placeholder:text-[#9296A5]/45 focus:border-[#397BFF] focus:outline-none"
                    />
                  </div>
                  {authError && (
                    <div className="flex items-start gap-2 rounded-lg border border-red-400/30 bg-red-500/10 p-3 text-xs text-red-200">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#245BFF] px-5 py-2.5 text-sm font-medium text-[#F5F7FF] transition hover:bg-[#397BFF] disabled:opacity-60"
                  >
                    {authLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>{authLoading ? copy.connecting : copy.ownerUnlockBtn}</span>
                  </button>
                </form>
              ) : (
                <div className="max-w-md rounded-lg border border-white/10 bg-[#09090D] p-4 text-sm leading-relaxed text-[#9296A5]">
                  {copy.ownerUnavailable}
                </div>
              )
            ) : (
              <form onSubmit={handleKeyLogin} className="max-w-md space-y-4">
                <div>
                  <label htmlFor="hf-key-id" className="mb-1.5 block text-xs text-[#9296A5]">
                    {copy.keyIdLabel}
                  </label>
                  <input
                    id="hf-key-id"
                    type="text"
                    required
                    autoComplete="off"
                    value={keyId}
                    onChange={(e) => setKeyId(e.target.value)}
                    placeholder={copy.keyIdPlaceholder}
                    className="w-full rounded-lg border border-white/12 bg-[#09090D] px-3.5 py-2.5 font-mono-tech text-xs text-[#F5F7FF] placeholder:text-[#9296A5]/45 focus:border-[#397BFF] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="hf-key-secret" className="mb-1.5 block text-xs text-[#9296A5]">
                    {copy.keySecretLabel}
                  </label>
                  <input
                    id="hf-key-secret"
                    type="password"
                    required
                    autoComplete="off"
                    value={keySecret}
                    onChange={(e) => setKeySecret(e.target.value)}
                    placeholder="••••••••••••••••"
                    className="w-full rounded-lg border border-white/12 bg-[#09090D] px-3.5 py-2.5 font-mono-tech text-xs text-[#F5F7FF] placeholder:text-[#9296A5]/45 focus:border-[#397BFF] focus:outline-none"
                  />
                </div>
                {authError && (
                  <div className="flex items-start gap-2 rounded-lg border border-red-400/30 bg-red-500/10 p-3 text-xs text-red-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{authError}</span>
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={authLoading || !session?.encryptionReady}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#245BFF] px-5 py-2.5 text-sm font-medium text-[#F5F7FF] transition hover:bg-[#397BFF] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {authLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>{authLoading ? copy.connecting : copy.connectKeyBtn}</span>
                  </button>
                  <span className="text-xs text-[#9296A5]">{copy.authNote}</span>
                </div>
              </form>
            )}
          </div>
        </div>
      ) : (
        <div className="grid divide-y divide-white/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Left Console Controls */}
          <div className="space-y-5 p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex gap-6">
                <div>
                  <div className="text-[11px] text-[#9296A5]">{copy.usageCompleted}</div>
                  <div className="font-mono-tech mt-0.5 text-base font-medium text-[#F5F7FF]">
                    {usage?.completedCount ?? '—'}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#9296A5]">{copy.usageEstimatedUsd}</div>
                  <div className="font-mono-tech mt-0.5 text-base font-medium text-[#F5F7FF]">
                    {usage?.estimatedUsd !== null && usage?.estimatedUsd !== undefined
                      ? `$${usage.estimatedUsd.toFixed(2)}`
                      : '—'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => void fetchUsage()}
                disabled={usageLoading}
                className="inline-flex items-center gap-1 text-xs text-[#9296A5] hover:text-[#F5F7FF]"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${usageLoading ? 'animate-spin' : ''}`} />
                <span>{copy.refreshUsage}</span>
              </button>
            </div>
            {usageError && <p className="text-xs text-red-300">{usageError}</p>}

            <div className="inline-flex rounded-lg border border-white/10 bg-[#09090D] p-1">
              <button
                type="button"
                onClick={() => setKind('image')}
                className={`rounded-md px-4 py-1.5 text-xs font-medium transition ${
                  kind === 'image'
                    ? 'bg-white/12 text-[#F5F7FF]'
                    : 'text-[#9296A5] hover:text-[#F5F7FF]'
                }`}
              >
                {copy.modeImage}
              </button>
              <button
                type="button"
                onClick={() => setKind('video')}
                className={`rounded-md px-4 py-1.5 text-xs font-medium transition ${
                  kind === 'video'
                    ? 'bg-white/12 text-[#F5F7FF]'
                    : 'text-[#9296A5] hover:text-[#F5F7FF]'
                }`}
              >
                {copy.modeVideo}
              </button>
            </div>

            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label htmlFor="hf-model" className="mb-1.5 block text-xs text-[#9296A5]">
                  {copy.modelLabel}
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
                  className="w-full rounded-lg border border-white/12 bg-[#09090D] px-3 py-2 text-sm text-[#F5F7FF] focus:border-[#397BFF] focus:outline-none"
                >
                  {filteredModels.map((m) => (
                    <option key={m.id} value={m.id} className="bg-[#0C0E14]">
                      {m.label} ({m.provider})
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-[#9296A5]">{currentModel.description}</p>
              </div>

              <div>
                <label htmlFor="hf-prompt" className="mb-1.5 block text-xs text-[#9296A5]">
                  {copy.promptLabel}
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
                  className="w-full resize-none rounded-lg border border-white/12 bg-[#09090D] px-3.5 py-2.5 text-sm leading-relaxed text-[#F5F7FF] placeholder:text-[#9296A5]/45 focus:border-[#397BFF] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div>
                  <label htmlFor="hf-aspect" className="mb-1 block text-[11px] text-[#9296A5]">
                    {copy.aspectRatioLabel}
                  </label>
                  <select
                    id="hf-aspect"
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value)}
                    className="w-full rounded-lg border border-white/12 bg-[#09090D] px-2.5 py-2 text-xs text-[#F5F7FF]"
                  >
                    {currentModel.aspectRatios.map((ar) => (
                      <option key={ar} value={ar} className="bg-[#0C0E14]">
                        {ar}
                      </option>
                    ))}
                  </select>
                </div>

                {currentModel.durations && (
                  <div>
                    <label htmlFor="hf-duration" className="mb-1 block text-[11px] text-[#9296A5]">
                      {copy.durationLabel}
                    </label>
                    <select
                      id="hf-duration"
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                      className="w-full rounded-lg border border-white/12 bg-[#09090D] px-2.5 py-2 text-xs text-[#F5F7FF]"
                    >
                      {currentModel.durations.map((d) => (
                        <option key={d} value={d} className="bg-[#0C0E14]">
                          {d}s
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {currentModel.resolutions && (
                  <div>
                    <label htmlFor="hf-resolution" className="mb-1 block text-[11px] text-[#9296A5]">
                      {copy.resolutionLabel}
                    </label>
                    <select
                      id="hf-resolution"
                      value={resolution}
                      onChange={(e) => setResolution(e.target.value)}
                      className="w-full rounded-lg border border-white/12 bg-[#09090D] px-2.5 py-2 text-xs text-[#F5F7FF]"
                    >
                      {currentModel.resolutions.map((res) => (
                        <option key={res} value={res} className="bg-[#0C0E14]">
                          {res}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {(estimate || estimateError) && (
                <div
                  className={`rounded-lg border px-3 py-2 text-xs ${
                    estimateError
                      ? 'border-red-400/30 bg-red-500/10 text-red-200'
                      : 'border-white/12 bg-[#09090D] text-[#DCE2F2]'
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
                <div className="flex items-start gap-2 rounded-lg border border-red-400/30 bg-red-500/10 p-3 text-xs text-red-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{genError}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => void handleEstimate()}
                  disabled={estimating || !prompt.trim()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2.5 text-xs font-medium text-[#DCE2F2] transition hover:border-white/30 disabled:opacity-50"
                >
                  {estimating && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>{estimating ? copy.estimating : copy.estimateBtn}</span>
                </button>
                <button
                  type="submit"
                  disabled={submitting || !prompt.trim()}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#245BFF] px-4 py-2.5 text-xs font-medium text-[#F5F7FF] transition hover:bg-[#397BFF] disabled:opacity-50"
                >
                  {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>{submitting ? copy.submitting : copy.generateBtn}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Viewport & History */}
          <div className="flex flex-col p-6 sm:p-7 lg:col-span-7">
            <div className="editorial-grid relative flex min-h-[300px] flex-1 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#08090D]">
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
                  <Loader2 className="h-6 w-6 animate-spin text-[#397BFF]" />
                  <div className="text-sm font-medium text-[#F5F7FF]">
                    {copy.statusLabels[activeJob.status]}
                  </div>
                  <div className="max-w-sm text-xs text-[#9296A5]">{activeJob.prompt}</div>
                  {activeJob.cancelUrl && (
                    <button
                      type="button"
                      onClick={() => void handleCancelJob(activeJob)}
                      className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs text-[#C9CFE0] hover:border-red-400/50 hover:text-red-200"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      <span>{copy.cancelBtn}</span>
                    </button>
                  )}
                </div>
              ) : activeJob && (activeJob.status === 'failed' || activeJob.status === 'nsfw') ? (
                <div className="flex flex-col items-center gap-2 p-8 text-center text-red-200">
                  <AlertCircle className="h-6 w-6" />
                  <div className="text-sm font-medium">{copy.statusLabels[activeJob.status]}</div>
                  {activeJob.error && <div className="max-w-sm text-xs text-[#9296A5]">{activeJob.error}</div>}
                </div>
              ) : (
                <p className="max-w-xs px-6 text-center text-xs leading-relaxed text-[#9296A5]">
                  {copy.historyEmpty}
                </p>
              )}
            </div>

            {activeJob && activeMediaUrl && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#09090D] px-4 py-2.5">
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
                    className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2.5 py-1.5 text-xs text-[#F5F7FF] hover:border-white/35"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    <span>{copy.openFullBtn}</span>
                  </a>
                  <a
                    href={`/api/studio/download?url=${encodeURIComponent(activeMediaUrl)}&kind=${activeJob.kind}`}
                    className="inline-flex items-center gap-1 rounded-md bg-[#245BFF] px-3 py-1.5 text-xs font-medium text-[#F5F7FF] hover:bg-[#397BFF]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{copy.downloadBtn}</span>
                  </a>
                </div>
              </div>
            )}

            <div className="mt-5">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="font-mono-tech text-[11px] text-[#9296A5]">
                  {copy.historyTitle} ({history.length})
                </span>
                {history.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setHistory([])
                      setActivePreviewId(null)
                    }}
                    className="inline-flex items-center gap-1 text-xs text-[#9296A5] hover:text-red-300"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>{copy.clearHistory}</span>
                  </button>
                )}
              </div>

              {history.length > 0 && (
                <div className="studio-scroll flex gap-2.5 overflow-x-auto pb-1">
                  {history.map((item) => {
                    const url = getMediaUrl(item)
                    const selected = activeJob?.requestId === item.requestId
                    return (
                      <button
                        key={item.requestId}
                        type="button"
                        onClick={() => setActivePreviewId(item.requestId)}
                        className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-md border text-left transition ${
                          selected
                            ? 'border-[#397BFF]'
                            : 'border-white/10 hover:border-white/25'
                        }`}
                      >
                        {url && item.kind === 'image' ? (
                          <img src={url} alt={item.prompt} className="h-full w-full object-cover" />
                        ) : (
                          <div className="flex h-full w-full flex-col justify-between bg-[#09090D] p-2">
                            <span className="font-mono-tech text-[9px] text-[#9296A5]">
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

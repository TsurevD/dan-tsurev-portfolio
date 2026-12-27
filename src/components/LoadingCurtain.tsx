import { useEffect, useState } from 'react'
import type { SiteCopy } from '@/data/content'

/**
 * Brief kinetic intro curtain that sweeps away once hydrated.
 * Content remains fully rendered underneath for SSR & SEO.
 */
export function LoadingCurtain({
  copy,
  name,
}: {
  copy: SiteCopy['loader']
  name: string
}) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<'visible' | 'exit' | 'gone'>('visible')

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      setPhase('gone')
      return
    }

    const start = performance.now()
    const duration = 780
    let rafId = 0

    const step = (now: number) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))
      if (t < 1) {
        rafId = requestAnimationFrame(step)
      } else {
        setPhase('exit')
        window.setTimeout(() => setPhase('gone'), 560)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [])

  if (phase === 'gone') return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09090D] transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === 'exit' ? 'pointer-events-none -translate-y-full opacity-90' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#245BFF]/20 blur-[110px]" />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center px-6 text-center">
        <div className="font-mono-tech text-[11px] tracking-[0.34em] text-[#8EB4FF]">
          {copy.tagline.toUpperCase()}
        </div>
        <div className="font-display mt-3 text-4xl font-bold tracking-[-0.04em] text-[#F5F7FF] uppercase">
          {name}
        </div>

        <div className="mt-8 h-px w-full overflow-hidden bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-[#245BFF] via-[#397BFF] to-[#F5F7FF] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 flex w-full items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#9296A5]">
          <span>{copy.status.toUpperCase()}</span>
          <span className="tabular-nums text-[#F5F7FF]">{String(progress).padStart(3, '0')}%</span>
        </div>
      </div>
    </div>
  )
}

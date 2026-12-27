import { useCallback, useEffect, useRef, useState } from 'react'
import { VERIFIED_LINKS, type Lang } from '@/data/content'

/**
 * Playful 3D Mini-Dan character that periodically sprints across the bottom edge of the screen
 * with a bouncy two-step running stride, floor shadow, and hover/tap WhatsApp greeting.
 * Runs reliably even on Windows machines where OS "Animation effects" is disabled.
 */
export function MiniDanRunner({ lang }: { lang: Lang }) {
  const [running, setRunning] = useState(false)
  const [direction, setDirection] = useState<'ltr' | 'rtl'>('ltr')
  const [paused, setPaused] = useState(false)
  const [greeted, setGreeted] = useState(false)

  const containerRef = useRef<HTMLDivElement | null>(null)
  const spriteRef = useRef<HTMLDivElement | null>(null)
  const shadowRef = useRef<HTMLDivElement | null>(null)
  const runningRef = useRef(false)
  const pausedRef = useRef(false)
  const runCountRef = useRef(0)

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  const triggerRun = useCallback(() => {
    if (typeof window === 'undefined') return
    if (runningRef.current) return

    const nextDir = runCountRef.current % 2 === 0 ? 'ltr' : 'rtl'
    runCountRef.current += 1
    runningRef.current = true
    setDirection(nextDir)
    setGreeted(false)
    setPaused(false)
    setRunning(true)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return

    // Preload sprite so first sprint starts instantaneously without pop-in
    const preload = new window.Image()
    preload.src = '/images/dan-runner.webp'

    // First sprint ~3.2s after opening the site
    const firstTimer = window.setTimeout(() => {
      triggerRun()
    }, 3200)

    // Periodic sprint every 24s
    const interval = window.setInterval(() => {
      triggerRun()
    }, 24000)

    // Also sprint when visitor scrolls down into the Contact / Footer zone
    let bottomTriggered = false
    const onScroll = () => {
      const scrolledTo = window.scrollY + window.innerHeight
      const total = document.documentElement.scrollHeight
      if (!bottomTriggered && total > 1100 && scrolledTo >= total - 260) {
        bottomTriggered = true
        triggerRun()
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.clearTimeout(firstTimer)
      window.clearInterval(interval)
      window.removeEventListener('scroll', onScroll)
    }
  }, [triggerRun])

  useEffect(() => {
    if (!running) return

    let rafId = 0
    let lastTime = performance.now()
    let progress = 0
    let stridePhase = 0
    const durationSec = window.innerWidth < 640 ? 4.8 : 6.5

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      if (!pausedRef.current) {
        progress += dt / durationSec
        stridePhase += dt * 16.0
      }

      const vw = window.innerWidth
      const startX = direction === 'ltr' ? -110 : vw + 110
      const endX = direction === 'ltr' ? vw + 110 : -110
      const x = startX + (endX - startX) * progress

      const hop = pausedRef.current ? 0 : Math.abs(Math.sin(stridePhase)) * 14
      const rock = pausedRef.current ? 0 : Math.sin(stridePhase) * 6
      const forwardLean = pausedRef.current ? 0 : direction === 'ltr' ? 7.5 : -7.5
      const squashY = pausedRef.current ? 1 : 1 + Math.abs(Math.sin(stridePhase)) * 0.05
      const flipScaleX = direction === 'ltr' ? 1 : -1

      if (containerRef.current) {
        containerRef.current.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`
      }
      if (spriteRef.current) {
        spriteRef.current.style.transform = `translate3d(0, ${(-hop).toFixed(1)}px, 0) rotate(${(
          forwardLean + rock
        ).toFixed(1)}deg) scale(${flipScaleX}, ${squashY.toFixed(3)})`
      }
      if (shadowRef.current) {
        const shadowScale = pausedRef.current ? 1 : 1 - (hop / 14) * 0.34
        shadowRef.current.style.transform = `translateX(-50%) scale(${shadowScale.toFixed(2)})`
        shadowRef.current.style.opacity = `${(0.58 * shadowScale).toFixed(2)}`
      }

      if (progress >= 1) {
        runningRef.current = false
        setRunning(false)
        return
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [running, direction])

  if (!running) return null

  const bubbleText =
    lang === 'ru' ? 'Шалом! Написать в WhatsApp 👋' : 'Shalom! Chat on WhatsApp 👋'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-36 overflow-hidden"
    >
      <div
        ref={containerRef}
        onMouseEnter={() => {
          setPaused(true)
          setGreeted(true)
        }}
        onMouseLeave={() => {
          setPaused(false)
        }}
        className="pointer-events-auto absolute bottom-1.5 left-0 flex flex-col items-center will-change-transform"
        style={{ transform: 'translate3d(-120px, 0, 0)' }}
      >
        {greeted && (
          <a
            href={VERIFIED_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-1.5 whitespace-nowrap rounded-full border border-[#397BFF]/50 bg-[#0C0E14]/95 px-3 py-1 text-[11px] font-medium text-[#F5F7FF] shadow-lg transition hover:bg-[#245BFF]"
          >
            {bubbleText}
          </a>
        )}

        <button
          type="button"
          tabIndex={-1}
          onClick={() => {
            setGreeted(true)
            setPaused((p) => !p)
          }}
          className="relative cursor-pointer focus:outline-none"
        >
          <div ref={spriteRef} className="origin-bottom will-change-transform">
            <img
              src="/images/dan-runner.webp"
              alt=""
              draggable={false}
              className="h-20 w-auto select-none drop-shadow-[0_6px_14px_rgba(36,91,255,0.35)] sm:h-24"
            />
          </div>

          <div
            ref={shadowRef}
            className="pointer-events-none absolute -bottom-0.5 left-1/2 h-2 w-12 -translate-x-1/2 rounded-full bg-black/75 blur-[2px]"
          />
        </button>
      </div>
    </div>
  )
}

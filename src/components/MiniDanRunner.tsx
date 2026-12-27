import { useEffect, useRef, useState } from 'react'

/**
 * 6-frame sprite-sheet runner (/images/dan-run-strip.webp, 6 frames of 170x220 = 1020x220).
 * Preloads & decodes the sprite sheet before launching, then runs completely uninterrupted
 * from fully off-screen on one side to fully off-screen on the opposite side.
 */
export function MiniDanRunner() {
  const [ready, setReady] = useState(false)
  const runnerRef = useRef<HTMLDivElement | null>(null)
  const spriteRef = useRef<HTMLDivElement | null>(null)
  const shadowRef = useRef<HTMLDivElement | null>(null)

  // 1. Preload and GPU-decode the 6-frame sprite strip before starting any run
  useEffect(() => {
    let cancelled = false
    const img = new window.Image()
    img.src = '/images/dan-run-strip.webp'

    const markReady = () => {
      if (!cancelled) setReady(true)
    }

    if (typeof img.decode === 'function') {
      img
        .decode()
        .then(markReady)
        .catch(() => {
          img.onload = markReady
        })
    } else {
      img.onload = markReady
    }

    return () => {
      cancelled = true
    }
  }, [])

  // 2. Continuous lifecycle loop: wait brief pause -> run 100% across viewport -> pause -> repeat
  useEffect(() => {
    if (!ready) return

    let rafId = 0
    let passCount = 0
    let state: 'waiting' | 'running' = 'waiting'
    // Start first full sprint 1.6s after sprite is decoded (right after loading curtain clears)
    let waitRemaining = 1.6
    let currentX = -180
    let startX = -180
    let endX = 0
    let distanceTraveled = 0
    let direction: 1 | -1 = 1
    let lastTime = performance.now()

    const beginPass = () => {
      const vw = window.innerWidth
      const margin = 150
      direction = passCount % 2 === 0 ? 1 : -1
      passCount += 1
      startX = direction === 1 ? -margin : vw + margin
      endX = direction === 1 ? vw + margin : -margin
      currentX = startX
      distanceTraveled = 0
      state = 'running'

      if (runnerRef.current) {
        runnerRef.current.style.opacity = '1'
        runnerRef.current.style.transform = `translate3d(${currentX}px, 0, 0)`
      }
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      if (document.hidden) {
        rafId = requestAnimationFrame(tick)
        return
      }

      if (state === 'waiting') {
        waitRemaining -= dt
        if (waitRemaining <= 0) {
          beginPass()
        }
        rafId = requestAnimationFrame(tick)
        return
      }

      // Dynamically respect live window width if user resizes mid-run so he ALWAYS clears 100% of screen!
      const vw = window.innerWidth
      endX = direction === 1 ? vw + 150 : -150
      const speedPxPerSec = vw < 640 ? 225 : 295

      const stepPx = speedPxPerSec * dt
      currentX += stepPx * direction
      distanceTraveled += stepPx

      // 6-frame run cycle stepped cleanly by distance (~23px per animation frame => ~12.8 fps stride, zero foot slip!)
      const frameIdx = Math.floor(distanceTraveled / 23) % 6
      const bgPosPct = frameIdx * 20 // For 6 equal frames: 0%, 20%, 40%, 60%, 80%, 100%

      if (runnerRef.current) {
        runnerRef.current.style.transform = `translate3d(${currentX.toFixed(1)}px, 0, 0)`
      }
      if (spriteRef.current) {
        spriteRef.current.style.backgroundPosition = `${bgPosPct}% 0%`
        spriteRef.current.style.transform = direction === 1 ? 'scaleX(1)' : 'scaleX(-1)'
      }
      if (shadowRef.current) {
        // Frame 3 is mid-air leap -> slightly tighter shadow
        const airborne = frameIdx === 3 || frameIdx === 2
        shadowRef.current.style.transform = `translateX(-50%) scale(${airborne ? 0.82 : 1})`
        shadowRef.current.style.opacity = airborne ? '0.38' : '0.58'
      }

      const finished =
        (direction === 1 && currentX >= endX) || (direction === -1 && currentX <= endX)

      if (finished) {
        state = 'waiting'
        waitRemaining = 14.0 // Rest 14s off-screen, then run all the way across again
        if (runnerRef.current) {
          runnerRef.current.style.opacity = '0'
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [ready])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-36 overflow-hidden select-none"
    >
      <div
        ref={runnerRef}
        className=" absolute bottom-1.5 left-0 will-change-transform"
        style={{ opacity: 0, transform: 'translate3d(-180px, 0, 0)' }}
      >
        <div
          ref={spriteRef}
          className="h-[104px] w-[80px] bg-no-repeat drop-shadow-[0_6px_14px_rgba(36,91,255,0.28)] sm:h-[122px] sm:w-[94px]"
          style={{
            backgroundImage: "url('/images/dan-run-strip.webp')",
            backgroundSize: '600% 100%',
            backgroundPosition: '0% 0%',
          }}
        />
        <div
          ref={shadowRef}
          className="absolute -bottom-0.5 left-1/2 h-2 w-12 -translate-x-1/2 rounded-full bg-black/75 blur-[2px]"
        />
      </div>
    </div>
  )
}

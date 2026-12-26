import { useEffect, useRef } from 'react'

/**
 * Subtle ambient background particles across the viewport.
 * Lightweight, respects reduced-motion and skips frames when tab is hidden.
 */
export function AmbientParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const count = width < 768 ? 22 : 44

    const particles = Array.from({ length: count }, (_, i) => ({
      x: ((i * 73.13) % 100) * 0.01 * width,
      y: ((i * 41.79) % 100) * 0.01 * height,
      vx: ((i % 7) - 3) * 0.045,
      vy: -0.08 - (i % 5) * 0.03,
      r: 0.9 + (i % 3) * 0.55,
      alpha: 0.14 + (i % 4) * 0.08,
      white: i % 6 === 0,
    }))

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    let rafId = 0
    const tick = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height)
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i]!
          p.x += p.vx
          p.y += p.vy
          if (p.y < -12) {
            p.y = height + 12
            p.x = ((p.x + width * 0.37) % width + width) % width
          }
          if (p.x < -12) p.x = width + 12
          if (p.x > width + 12) p.x = -12
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fillStyle = p.white
            ? `rgba(245, 247, 255, ${p.alpha})`
            : `rgba(57, 123, 255, ${p.alpha})`
          ctx.fill()
        }
      }
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-70"
    />
  )
}

import { useEffect, useRef } from 'react'

interface Point3D {
  x: number
  y: number
  z: number
  phase: number
  size: number
  accent: boolean
}

/**
 * Lightweight 60fps interactive 3D-inspired electric cobalt sphere using Fibonacci point distribution,
 * Fresnel rim lighting, tilted orbital rings, and dynamic pointer magnetism.
 */
export function ParticleSphere({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.innerWidth < 768
    const totalPoints = isMobile ? 260 : 520

    const points: Point3D[] = []
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < totalPoints; i += 1) {
      const y = 1 - (i / (totalPoints - 1)) * 2
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = goldenAngle * i
      points.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        phase: (i * 0.37) % (Math.PI * 2),
        size: i % 11 === 0 ? 2.4 : i % 5 === 0 ? 1.75 : 1.15,
        accent: i % 13 === 0,
      })
    }

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0
    let targetMx = 0
    let targetMy = 0
    let mx = 0
    let my = 0
    let rotY = 0
    let rotX = 0.22
    let lastTime = performance.now()
    let isVisible = true

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      targetMx = Math.max(-1, Math.min(1, (e.clientX - cx) / (rect.width * 0.65 || 1)))
      targetMy = Math.max(-1, Math.min(1, (e.clientY - cy) / (rect.height * 0.65 || 1)))
    }

    const onPointerLeave = () => {
      targetMx = 0
      targetMy = 0
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 },
    )
    observer.observe(canvas)

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      const t = now * 0.001

      if (!isVisible) {
        rafId = requestAnimationFrame(drawFrame)
        return
      }

      ctx.clearRect(0, 0, width, height)

      mx += (targetMx - mx) * (reduceMotion ? 1 : 0.06)
      my += (targetMy - my) * (reduceMotion ? 1 : 0.06)

      if (!reduceMotion) {
        rotY += dt * 0.24
      }
      const currentRotY = rotY + mx * 0.55
      const currentRotX = rotX + my * 0.35

      const cx = width * 0.5
      const cy = height * 0.5
      const r = Math.min(width, height) * 0.355

      // Ambient deep electric glow behind sphere
      const backGlow = ctx.createRadialGradient(
        cx + mx * 18,
        cy + my * 18,
        r * 0.05,
        cx,
        cy,
        r * 1.65,
      )
      backGlow.addColorStop(0, 'rgba(57, 123, 255, 0.32)')
      backGlow.addColorStop(0.36, 'rgba(36, 91, 255, 0.16)')
      backGlow.addColorStop(0.7, 'rgba(36, 91, 255, 0.04)')
      backGlow.addColorStop(1, 'rgba(9, 9, 13, 0)')
      ctx.fillStyle = backGlow
      ctx.fillRect(0, 0, width, height)

      // Dark glass core sphere with cobalt Fresnel edge
      const coreGrad = ctx.createRadialGradient(
        cx - r * 0.32 + mx * 16,
        cy - r * 0.32 + my * 16,
        r * 0.08,
        cx,
        cy,
        r * 1.02,
      )
      coreGrad.addColorStop(0, 'rgba(57, 123, 255, 0.28)')
      coreGrad.addColorStop(0.55, 'rgba(13, 20, 46, 0.62)')
      coreGrad.addColorStop(0.88, 'rgba(36, 91, 255, 0.32)')
      coreGrad.addColorStop(1, 'rgba(57, 123, 255, 0.05)')

      ctx.beginPath()
      ctx.arc(cx, cy, r * 0.99, 0, Math.PI * 2)
      ctx.fillStyle = coreGrad
      ctx.fill()

      // Subtle inner rim outline
      ctx.beginPath()
      ctx.arc(cx, cy, r * 0.995, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(115, 165, 255, 0.28)'
      ctx.lineWidth = 1.2
      ctx.stroke()

      // Tilted orbital rings
      const drawOrbit = (rx: number, ry: number, angle: number, alpha: number, dash: number[]) => {
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(angle)
        ctx.beginPath()
        ctx.setLineDash(dash)
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(92, 148, 255, ${alpha})`
        ctx.lineWidth = 1
        ctx.stroke()
        ctx.restore()
      }
      drawOrbit(r * 1.32, r * 0.36, -0.34 + mx * 0.12, 0.28, [6, 8])
      drawOrbit(r * 1.18, r * 0.28, 0.62 - my * 0.12, 0.2, [])

      // Project 3D Fibonacci particles
      const cosY = Math.cos(currentRotY)
      const sinY = Math.sin(currentRotY)
      const cosX = Math.cos(currentRotX)
      const sinX = Math.sin(currentRotX)

      const projected: Array<{ sx: number; sy: number; z: number; alpha: number; size: number; accent: boolean }> = []

      for (let i = 0; i < points.length; i += 1) {
        const p = points[i]!
        const breathe = reduceMotion ? 1 : 1 + Math.sin(t * 1.4 + p.phase) * 0.035

        // Rotate Y then X
        const x1 = p.x * cosY - p.z * sinY
        const z1 = p.x * sinY + p.z * cosY
        const y2 = p.y * cosX - z1 * sinX
        const z2 = p.y * sinX + z1 * cosX

        const perspective = 2.6 / (2.6 - z2 * 0.9)
        const sx = cx + x1 * r * breathe * perspective
        const sy = cy + y2 * r * breathe * perspective
        const depth = (z2 + 1) * 0.5
        const alpha = 0.08 + depth * depth * 0.85

        projected.push({
          sx,
          sy,
          z: z2,
          alpha,
          size: p.size * perspective * (0.65 + depth * 0.55),
          accent: p.accent,
        })
      }

      projected.sort((a, b) => a.z - b.z)

      // Faint constellation links between nearest bright front points
      ctx.lineWidth = 0.6
      const frontSlice = projected.slice(-Math.min(72, projected.length))
      for (let i = 0; i < frontSlice.length; i += 1) {
        const a = frontSlice[i]!
        for (let j = i + 1; j < frontSlice.length; j += 1) {
          const b = frontSlice[j]!
          const dx = a.sx - b.sx
          const dy = a.sy - b.sy
          const d2 = dx * dx + dy * dy
          if (d2 < 2400 && d2 > 220) {
            ctx.strokeStyle = `rgba(57, 123, 255, ${(1 - d2 / 2400) * 0.16})`
            ctx.beginPath()
            ctx.moveTo(a.sx, a.sy)
            ctx.lineTo(b.sx, b.sy)
            ctx.stroke()
          }
        }
      }

      // Draw particles
      for (let i = 0; i < projected.length; i += 1) {
        const p = projected[i]!
        ctx.beginPath()
        ctx.arc(p.sx, p.sy, p.size, 0, Math.PI * 2)
        if (p.accent) {
          ctx.fillStyle = `rgba(245, 247, 255, ${Math.min(0.95, p.alpha * 1.15)})`
        } else {
          ctx.fillStyle = `rgba(57, 123, 255, ${p.alpha})`
        }
        ctx.fill()
      }

      // Highlight specular arc
      ctx.beginPath()
      ctx.arc(cx, cy, r * 0.99, Math.PI * 1.08, Math.PI * 1.56)
      ctx.strokeStyle = 'rgba(245, 247, 255, 0.25)'
      ctx.lineWidth = 1.6
      ctx.stroke()

      if (!reduceMotion) {
        rafId = requestAnimationFrame(drawFrame)
      }
    }

    drawFrame(performance.now())

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  )
}

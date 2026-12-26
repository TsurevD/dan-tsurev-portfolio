import { useEffect, useRef } from 'react'

interface GlobePoint {
  x: number
  y: number
  z: number
  size: number
  land: boolean
  phase: number
}

interface SignalArc {
  points: Array<{ x: number; y: number; z: number }>
  speed: number
  offset: number
  dest: { x: number; y: number; z: number; label: string }
}

function latLonToVec3(latDeg: number, lonDeg: number, radius = 1) {
  const lat = (latDeg * Math.PI) / 180
  const lon = (lonDeg * Math.PI) / 180
  return {
    x: radius * Math.cos(lat) * Math.sin(lon),
    y: -radius * Math.sin(lat),
    z: radius * Math.cos(lat) * Math.cos(lon),
  }
}

/**
 * Procedural landmass harmonic field so the globe reads immediately as a living planet
 * with dense illuminated continents and sparse ocean telemetry points.
 */
function isContinentLike(latDeg: number, lonDeg: number): boolean {
  const la = (latDeg * Math.PI) / 180
  const lo = (lonDeg * Math.PI) / 180
  const v =
    Math.sin(lo * 1.7 + 0.6) * Math.cos(la * 1.8) * 0.65 +
    Math.cos(lo * 3.1 - 1.1) * Math.cos(la * 2.4) * 0.45 +
    Math.sin(la * 3.3 + 0.4) * Math.cos(lo * 2.2) * 0.35 +
    Math.cos((lo - 0.6) * 1.1) * Math.sin((la + 0.5) * 1.6) * 0.4
  return latDeg > -58 && latDeg < 76 && v > 0.12
}

function buildArc(
  fromLat: number,
  fromLon: number,
  toLat: number,
  toLon: number,
  segments = 36,
  altitude = 0.28,
) {
  const a = latLonToVec3(fromLat, fromLon, 1)
  const b = latLonToVec3(toLat, toLon, 1)
  const pts: Array<{ x: number; y: number; z: number }> = []
  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments
    const lx = a.x * (1 - t) + b.x * t
    const ly = a.y * (1 - t) + b.y * t
    const lz = a.z * (1 - t) + b.z * t
    const len = Math.hypot(lx, ly, lz) || 1
    const lift = 1 + Math.sin(t * Math.PI) * altitude
    pts.push({
      x: (lx / len) * lift,
      y: (ly / len) * lift,
      z: (lz / len) * lift,
    })
  }
  return pts
}

const TLV = { lat: 32.0853, lon: 34.7818 }

const DESTINATIONS = [
  { lat: 40.71, lon: -74.0, label: 'NYC', speed: 0.46, offset: 0.0, alt: 0.34 },
  { lat: 51.5, lon: -0.12, label: 'LDN', speed: 0.62, offset: 0.21, alt: 0.22 },
  { lat: 52.52, lon: 13.4, label: 'BER', speed: 0.68, offset: 0.48, alt: 0.19 },
  { lat: 35.68, lon: 139.69, label: 'TYO', speed: 0.42, offset: 0.63, alt: 0.36 },
  { lat: 1.35, lon: 103.82, label: 'SGP', speed: 0.5, offset: 0.81, alt: 0.3 },
  { lat: -23.55, lon: -46.63, label: 'GRU', speed: 0.39, offset: 0.34, alt: 0.38 },
]

export function ParticleSphere({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.innerWidth < 768
    const sampleCount = isMobile ? 540 : 1050

    // Build Fibonacci planet points with continent density contrast
    const points: GlobePoint[] = []
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < sampleCount; i += 1) {
      const y = 1 - (i / (sampleCount - 1)) * 2
      const latDeg = -(Math.asin(Math.max(-1, Math.min(1, y))) * 180) / Math.PI
      const theta = golden * i
      const lonDeg = (((theta * 180) / Math.PI) % 360) - 180
      const land = isContinentLike(latDeg, lonDeg)
      if (!land && i % 4 !== 0) continue
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y))
      points.push({
        x: Math.sin((lonDeg * Math.PI) / 180) * rAtY,
        y,
        z: Math.cos((lonDeg * Math.PI) / 180) * rAtY,
        size: land ? (i % 7 === 0 ? 2.15 : 1.45) : 0.9,
        land,
        phase: (i * 0.29) % (Math.PI * 2),
      })
    }

    // Build latitude & longitude wireframe graticule curves
    const meridians: Array<Array<{ x: number; y: number; z: number }>> = []
    for (let lon = -150; lon <= 180; lon += 30) {
      const line: Array<{ x: number; y: number; z: number }> = []
      for (let lat = -75; lat <= 75; lat += 6) {
        line.push(latLonToVec3(lat, lon, 1.002))
      }
      meridians.push(line)
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      const line: Array<{ x: number; y: number; z: number }> = []
      for (let lon = -180; lon <= 180; lon += 6) {
        line.push(latLonToVec3(lat, lon, 1.002))
      }
      meridians.push(line)
    }

    const tlvVec = latLonToVec3(TLV.lat, TLV.lon, 1.012)
    const arcs: SignalArc[] = DESTINATIONS.map((d) => ({
      points: buildArc(TLV.lat, TLV.lon, d.lat, d.lon, 38, d.alt),
      speed: d.speed,
      offset: d.offset,
      dest: { ...latLonToVec3(d.lat, d.lon, 1.01), label: d.label },
    }))

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0
    let isVisible = true

    // Start rotated so Tel Aviv / EMEA faces the viewer on initial load
    let rotY = -0.52
    let rotX = 0.28
    let velY = 0
    let velX = 0
    let isDragging = false
    let lastDragX = 0
    let lastDragY = 0

    let pointerX = -9999
    let pointerY = -9999
    let hoverNormX = 0
    let hoverNormY = 0
    let smoothHoverX = 0
    let smoothHoverY = 0
    let lastTime = performance.now()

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

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true
      lastDragX = e.clientX
      lastDragY = e.clientY
      canvas.setPointerCapture?.(e.pointerId)
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointerX = e.clientX - rect.left
      pointerY = e.clientY - rect.top
      hoverNormX = Math.max(-1, Math.min(1, (pointerX - rect.width * 0.5) / (rect.width * 0.5 || 1)))
      hoverNormY = Math.max(-1, Math.min(1, (pointerY - rect.height * 0.5) / (rect.height * 0.5 || 1)))

      if (isDragging) {
        const dx = e.clientX - lastDragX
        const dy = e.clientY - lastDragY
        lastDragX = e.clientX
        lastDragY = e.clientY
        rotY += dx * 0.0075
        rotX = Math.max(-0.85, Math.min(0.85, rotX + dy * 0.006))
        velY = dx * 0.22
        velX = dy * 0.14
      }
    }

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return
      isDragging = false
      canvas.releasePointerCapture?.(e.pointerId)
    }

    const onPointerLeave = () => {
      pointerX = -9999
      pointerY = -9999
      hoverNormX = 0
      hoverNormY = 0
    }

    canvas.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    canvas.addEventListener('pointerleave', onPointerLeave, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 },
    )
    observer.observe(canvas)

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      const t = now * 0.001

      if (!isVisible) {
        rafId = requestAnimationFrame(draw)
        return
      }

      ctx.clearRect(0, 0, width, height)

      smoothHoverX += (hoverNormX - smoothHoverX) * 0.08
      smoothHoverY += (hoverNormY - smoothHoverY) * 0.08

      if (!isDragging) {
        if (!reduceMotion) {
          // Active, lively planetary rotation + smooth drag momentum decay
          rotY += (0.44 + velY) * dt
          rotX += velX * dt
          rotX += (0.28 - rotX) * dt * 1.4
        }
        velY *= Math.pow(0.08, dt)
        velX *= Math.pow(0.08, dt)
      }

      const cx = width * 0.5
      const cy = height * 0.5
      const r = Math.min(width, height) * 0.37

      const curRotY = rotY + smoothHoverX * 0.18
      const curRotX = Math.max(-0.9, Math.min(0.9, rotX + smoothHoverY * 0.14))
      const cosY = Math.cos(curRotY)
      const sinY = Math.sin(curRotY)
      const cosX = Math.cos(curRotX)
      const sinX = Math.sin(curRotX)

      const project = (vx: number, vy: number, vz: number) => {
        const x1 = vx * cosY + vz * sinY
        const z1 = -vx * sinY + vz * cosY
        const y2 = vy * cosX - z1 * sinX
        const z2 = vy * sinX + z1 * cosX
        const persp = 2.75 / (2.75 - z2 * 0.85)
        return {
          sx: cx + x1 * r * persp,
          sy: cy + y2 * r * persp,
          z: z2,
          persp,
        }
      }

      // 1. Atmosphere halo
      const halo = ctx.createRadialGradient(
        cx - r * 0.2 + smoothHoverX * 14,
        cy - r * 0.2 + smoothHoverY * 14,
        r * 0.2,
        cx,
        cy,
        r * 1.55,
      )
      halo.addColorStop(0, 'rgba(57, 123, 255, 0.26)')
      halo.addColorStop(0.52, 'rgba(36, 91, 255, 0.12)')
      halo.addColorStop(0.82, 'rgba(36, 91, 255, 0.03)')
      halo.addColorStop(1, 'rgba(9, 9, 13, 0)')
      ctx.fillStyle = halo
      ctx.fillRect(0, 0, width, height)

      // 2. Back half of orbital satellite tracks
      const drawOrbitHalf = (
        rx: number,
        ry: number,
        tilt: number,
        front: boolean,
        satSpeed: number,
        satOffset: number,
      ) => {
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(tilt)
        ctx.beginPath()
        ctx.ellipse(0, 0, rx, ry, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2)
        ctx.strokeStyle = front ? 'rgba(96, 152, 255, 0.32)' : 'rgba(57, 123, 255, 0.14)'
        ctx.lineWidth = 1
        ctx.stroke()

        // Racing orbital satellite packet
        const angle = ((t * satSpeed + satOffset) % 1) * Math.PI * 2
        const inFront = Math.sin(angle) >= 0
        if (inFront === front && !reduceMotion) {
          for (let trail = 5; trail >= 0; trail -= 1) {
            const ta = angle - trail * 0.065
            const sx = Math.cos(ta) * rx
            const sy = Math.sin(ta) * ry
            ctx.beginPath()
            ctx.arc(sx, sy, trail === 0 ? 2.8 : 1.5 - trail * 0.2, 0, Math.PI * 2)
            ctx.fillStyle =
              trail === 0
                ? 'rgba(245, 247, 255, 0.96)'
                : `rgba(57, 123, 255, ${(1 - trail / 6) * 0.48})`
            ctx.fill()
          }
        }
        ctx.restore()
      }

      drawOrbitHalf(r * 1.28, r * 0.36, -0.38 + smoothHoverX * 0.08, false, 0.22, 0.1)
      drawOrbitHalf(r * 1.17, r * 0.27, 0.56 - smoothHoverY * 0.08, false, -0.31, 0.55)

      // 3. Planet obsidian sphere body + crisp atmosphere rim
      const bodyGrad = ctx.createRadialGradient(
        cx - r * 0.36,
        cy - r * 0.36,
        r * 0.05,
        cx,
        cy,
        r * 1.02,
      )
      bodyGrad.addColorStop(0, 'rgba(32, 68, 168, 0.34)')
      bodyGrad.addColorStop(0.55, 'rgba(11, 16, 32, 0.88)')
      bodyGrad.addColorStop(0.92, 'rgba(18, 42, 110, 0.58)')
      bodyGrad.addColorStop(1, 'rgba(72, 138, 255, 0.42)')

      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fillStyle = bodyGrad
      ctx.fill()

      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(116, 168, 255, 0.38)'
      ctx.lineWidth = 1.25
      ctx.stroke()

      // 4. 3D Graticule meridians & parallels (front hemisphere visible, back faint)
      ctx.lineWidth = 0.75
      for (let m = 0; m < meridians.length; m += 1) {
        const line = meridians[m]!
        ctx.beginPath()
        let started = false
        for (let i = 0; i < line.length; i += 1) {
          const pt = line[i]!
          const p = project(pt.x, pt.y, pt.z)
          if (p.z > -0.15) {
            if (!started) {
              ctx.moveTo(p.sx, p.sy)
              started = true
            } else {
              ctx.lineTo(p.sx, p.sy)
            }
          } else {
            started = false
          }
        }
        ctx.strokeStyle = 'rgba(84, 138, 255, 0.13)'
        ctx.stroke()
      }

      // 5. Continent & ocean points with dynamic cursor wave lift
      const projectedPts: Array<{
        sx: number
        sy: number
        z: number
        size: number
        land: boolean
        boost: number
        shimmer: number
      }> = []

      for (let i = 0; i < points.length; i += 1) {
        const pt = points[i]!
        const p = project(pt.x, pt.y, pt.z)
        if (p.z < -0.35) continue

        const dx = p.sx - pointerX
        const dy = p.sy - pointerY
        const dist = Math.hypot(dx, dy)
        const boost = p.z > 0 && dist < 84 ? Math.pow(1 - dist / 84, 2) : 0
        const shimmer = reduceMotion ? 0.5 : 0.5 + 0.5 * Math.sin(t * 2.6 + pt.phase)

        projectedPts.push({
          sx: p.sx + (boost > 0 ? (dx / (dist || 1)) * -boost * 5 : 0),
          sy: p.sy + (boost > 0 ? (dy / (dist || 1)) * -boost * 5 : 0),
          z: p.z,
          size: pt.size * p.persp * (1 + boost * 0.85),
          land: pt.land,
          boost,
          shimmer,
        })
      }

      projectedPts.sort((a, b) => a.z - b.z)

      for (let i = 0; i < projectedPts.length; i += 1) {
        const p = projectedPts[i]!
        const depthAlpha = Math.max(0.06, Math.min(1, (p.z + 0.35) / 1.25))
        ctx.beginPath()
        ctx.arc(p.sx, p.sy, p.size, 0, Math.PI * 2)
        if (p.boost > 0.22) {
          ctx.fillStyle = `rgba(245, 247, 255, ${Math.min(1, depthAlpha * (0.7 + p.boost * 0.5))})`
        } else if (p.land) {
          const bright = p.shimmer > 0.86
          ctx.fillStyle = bright
            ? `rgba(220, 234, 255, ${depthAlpha * 0.92})`
            : `rgba(68, 134, 255, ${depthAlpha * 0.85})`
        } else {
          ctx.fillStyle = `rgba(57, 123, 255, ${depthAlpha * 0.26})`
        }
        ctx.fill()
      }

      // 6. Live Great-Circle Signal Arcs from Tel Aviv to global nodes
      for (let a = 0; a < arcs.length; a += 1) {
        const arc = arcs[a]!
        const projArc = arc.points.map((pt) => project(pt.x, pt.y, pt.z))

        // Base arc path
        ctx.beginPath()
        let started = false
        for (let i = 0; i < projArc.length; i += 1) {
          const p = projArc[i]!
          if (p.z > -0.22) {
            if (!started) {
              ctx.moveTo(p.sx, p.sy)
              started = true
            } else {
              ctx.lineTo(p.sx, p.sy)
            }
          } else {
            started = false
          }
        }
        ctx.strokeStyle = 'rgba(92, 154, 255, 0.24)'
        ctx.lineWidth = 1.05
        ctx.stroke()

        // Animated shooting energy packet along the arc
        const prog = reduceMotion ? 0.65 : (t * arc.speed + arc.offset) % 1
        const headIdx = Math.min(projArc.length - 1, Math.floor(prog * (projArc.length - 1)))
        const tailIdx = Math.max(0, headIdx - 8)

        ctx.beginPath()
        let segStarted = false
        for (let i = tailIdx; i <= headIdx; i += 1) {
          const p = projArc[i]!
          if (p.z > -0.22) {
            if (!segStarted) {
              ctx.moveTo(p.sx, p.sy)
              segStarted = true
            } else {
              ctx.lineTo(p.sx, p.sy)
            }
          }
        }
        ctx.strokeStyle = 'rgba(245, 247, 255, 0.9)'
        ctx.lineWidth = 1.9
        ctx.stroke()

        const head = projArc[headIdx]!
        if (head && head.z > -0.18) {
          ctx.beginPath()
          ctx.arc(head.sx, head.sy, 2.6, 0, Math.PI * 2)
          ctx.fillStyle = '#F5F7FF'
          ctx.fill()
        }

        // Destination node + landing ripple
        const destP = project(arc.dest.x, arc.dest.y, arc.dest.z)
        if (destP.z > 0.05) {
          ctx.beginPath()
          ctx.arc(destP.sx, destP.sy, 2.2, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(164, 198, 255, 0.9)'
          ctx.fill()

          if (prog > 0.84 && !reduceMotion) {
            const ripple = (prog - 0.84) / 0.16
            ctx.beginPath()
            ctx.arc(destP.sx, destP.sy, 3 + ripple * 13, 0, Math.PI * 2)
            ctx.strokeStyle = `rgba(142, 180, 255, ${(1 - ripple) * 0.75})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }

      // 7. Tel Aviv Home Beacon (32.08°N, 34.78°E)
      const tlvP = project(tlvVec.x, tlvVec.y, tlvVec.z)
      if (tlvP.z > -0.05) {
        const pulse = reduceMotion ? 0.4 : (t * 0.9) % 1
        ctx.beginPath()
        ctx.arc(tlvP.sx, tlvP.sy, 4 + pulse * 18, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(245, 247, 255, ${(1 - pulse) * 0.75})`
        ctx.lineWidth = 1.3
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(tlvP.sx, tlvP.sy, 4.2, 0, Math.PI * 2)
        ctx.fillStyle = '#F5F7FF'
        ctx.fill()

        ctx.font = '500 9.5px "JetBrains Mono", monospace'
        ctx.fillStyle = 'rgba(245, 247, 255, 0.92)'
        ctx.fillText('TLV', tlvP.sx + 8, tlvP.sy + 3)
      }

      // 8. Front half of orbital satellite tracks + specular rim highlight
      drawOrbitHalf(r * 1.28, r * 0.36, -0.38 + smoothHoverX * 0.08, true, 0.22, 0.1)
      drawOrbitHalf(r * 1.17, r * 0.27, 0.56 - smoothHoverY * 0.08, true, -0.31, 0.55)

      ctx.beginPath()
      ctx.arc(cx, cy, r, Math.PI * 1.08, Math.PI * 1.52)
      ctx.strokeStyle = 'rgba(245, 247, 255, 0.32)'
      ctx.lineWidth = 1.6
      ctx.stroke()

      if (!reduceMotion || isDragging) {
        rafId = requestAnimationFrame(draw)
      }
    }

    draw(performance.now())

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D globe centered on Tel Aviv"
      className={`cursor-grab touch-none select-none active:cursor-grabbing ${className}`}
    />
  )
}

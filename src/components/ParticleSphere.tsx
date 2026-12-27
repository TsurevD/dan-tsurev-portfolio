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
  { lat: 40.71, lon: -74.0, label: 'NYC', speed: 0.55, offset: 0.0, alt: 0.34 },
  { lat: 51.5, lon: -0.12, label: 'LDN', speed: 0.72, offset: 0.21, alt: 0.22 },
  { lat: 52.52, lon: 13.4, label: 'BER', speed: 0.78, offset: 0.48, alt: 0.19 },
  { lat: 35.68, lon: 139.69, label: 'TYO', speed: 0.5, offset: 0.63, alt: 0.36 },
  { lat: 1.35, lon: 103.82, label: 'SGP', speed: 0.6, offset: 0.81, alt: 0.3 },
  { lat: -23.55, lon: -46.63, label: 'GRU', speed: 0.47, offset: 0.34, alt: 0.38 },
]

// 5 orbital anchor slots around the planet for BUSINESS / IDEAS / AI / DATA / GROWTH
const KEYWORD_SLOTS = [
  { baseAngle: -2.42, radiusX: 1.36, radiusY: 1.05, bobSpeed: 1.5, bobAmp: 11, phase: 0.1 }, // top-left (БИЗНЕС)
  { baseAngle: -1.56, radiusX: 1.24, radiusY: 1.22, bobSpeed: 1.8, bobAmp: 9, phase: 1.3 },  // top (ИДЕИ)
  { baseAngle: -0.45, radiusX: 1.38, radiusY: 1.08, bobSpeed: 1.65, bobAmp: 12, phase: 2.4 }, // top-right (ИИ)
  { baseAngle: 2.38, radiusX: 1.34, radiusY: 1.04, bobSpeed: 1.4, bobAmp: 10, phase: 3.7 },  // bottom-left (ДАННЫЕ)
  { baseAngle: 0.58, radiusX: 1.34, radiusY: 1.06, bobSpeed: 1.75, bobAmp: 11, phase: 4.9 }, // bottom-right (РОСТ)
]

export function ParticleSphere({
  keywords,
  className = '',
}: {
  keywords: [string, string, string, string, string]
  className?: string
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const badgeRefs = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const isMobile = window.innerWidth < 768
    const sampleCount = isMobile ? 560 : 1100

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
        size: land ? (i % 6 === 0 ? 2.25 : 1.5) : 0.95,
        land,
        phase: (i * 0.29) % (Math.PI * 2),
      })
    }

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
        rotY += dx * 0.008
        rotX = Math.max(-0.85, Math.min(0.85, rotX + dy * 0.006))
        velY = dx * 0.25
        velX = dy * 0.16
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

    // Always run 60fps loop when tab is visible (unaffected by Windows prefers-reduced-motion OS toggle!)
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      const t = now * 0.001

      if (document.hidden) {
        rafId = requestAnimationFrame(draw)
        return
      }

      if (width === 0 || height === 0) resize()
      ctx.clearRect(0, 0, width, height)

      smoothHoverX += (hoverNormX - smoothHoverX) * 0.08
      smoothHoverY += (hoverNormY - smoothHoverY) * 0.08

      if (!isDragging) {
        rotY += (0.56 + velY) * dt
        rotX += velX * dt
        rotX += (0.28 - rotX) * dt * 1.4
        velY *= Math.pow(0.08, dt)
        velX *= Math.pow(0.08, dt)
      }

      const cx = width * 0.5
      const cy = height * 0.5
      const r = Math.min(width, height) * 0.335

      const curRotY = rotY + smoothHoverX * 0.22
      const curRotX = Math.max(-0.9, Math.min(0.9, rotX + smoothHoverY * 0.16))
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

      // 1. Breathing cobalt atmosphere halo
      const breath = 1 + Math.sin(t * 1.7) * 0.06
      const halo = ctx.createRadialGradient(
        cx - r * 0.18 + smoothHoverX * 16,
        cy - r * 0.18 + smoothHoverY * 16,
        r * 0.15,
        cx,
        cy,
        r * 1.68 * breath,
      )
      halo.addColorStop(0, 'rgba(57, 123, 255, 0.34)')
      halo.addColorStop(0.5, 'rgba(36, 91, 255, 0.15)')
      halo.addColorStop(0.82, 'rgba(36, 91, 255, 0.04)')
      halo.addColorStop(1, 'rgba(9, 9, 13, 0)')
      ctx.fillStyle = halo
      ctx.fillRect(0, 0, width, height)

      // 2. Update & tether the 5 alive orbiting keyword pills (БИЗНЕС / ИДЕИ / ИИ / ДАННЫЕ / РОСТ)
      const mobileScale = width < 480 ? 0.84 : 1
      for (let k = 0; k < KEYWORD_SLOTS.length; k += 1) {
        const slot = KEYWORD_SLOTS[k]!
        // Gentle orbital sway + elliptical drift + vertical bob + cursor parallax
        const sway = Math.sin(t * 0.72 + slot.phase) * 0.18
        const ang = slot.baseAngle + sway
        const bobX = Math.cos(t * slot.bobSpeed * 0.8 + slot.phase) * (slot.bobAmp * 0.7)
        const bobY = Math.sin(t * slot.bobSpeed + slot.phase) * slot.bobAmp

        const bx =
          cx +
          Math.cos(ang) * r * slot.radiusX * mobileScale +
          bobX +
          smoothHoverX * (12 + k * 2)
        const by =
          cy +
          Math.sin(ang) * r * slot.radiusY * mobileScale +
          bobY +
          smoothHoverY * (10 + k * 2)

        // Draw subtle live energy filament from planet rim toward each orbiting keyword badge
        const rimX = cx + Math.cos(ang) * r * 1.01
        const rimY = cy + Math.sin(ang) * r * 1.01
        const lineGrad = ctx.createLinearGradient(rimX, rimY, bx, by)
        lineGrad.addColorStop(0, 'rgba(92, 152, 255, 0.38)')
        lineGrad.addColorStop(1, 'rgba(57, 123, 255, 0.05)')
        ctx.beginPath()
        ctx.setLineDash([3, 5])
        ctx.lineDashOffset = -t * 24
        ctx.moveTo(rimX, rimY)
        ctx.lineTo(bx, by)
        ctx.strokeStyle = lineGrad
        ctx.lineWidth = 1
        ctx.stroke()
        ctx.setLineDash([])

        // Rim anchor spark
        ctx.beginPath()
        ctx.arc(rimX, rimY, 2, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(150, 192, 255, 0.8)'
        ctx.fill()

        const badgeEl = badgeRefs.current[k]
        if (badgeEl) {
          const pulseScale = 1 + Math.sin(t * 2.1 + slot.phase) * 0.035
          badgeEl.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(
            1,
          )}px, 0) translate(-50%, -50%) scale(${pulseScale.toFixed(3)})`
        }
      }

      // 3. Back half of orbital satellite tracks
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
        ctx.strokeStyle = front ? 'rgba(96, 152, 255, 0.36)' : 'rgba(57, 123, 255, 0.16)'
        ctx.lineWidth = 1
        ctx.stroke()

        const angle = (((t * satSpeed + satOffset) % 1 + 1) % 1) * Math.PI * 2
        const inFront = Math.sin(angle) >= 0
        if (inFront === front) {
          for (let trail = 6; trail >= 0; trail -= 1) {
            const dirSign = satSpeed >= 0 ? 1 : -1
            const ta = angle - dirSign * trail * 0.065
            const sx = Math.cos(ta) * rx
            const sy = Math.sin(ta) * ry
            ctx.beginPath()
            ctx.arc(sx, sy, trail === 0 ? 3 : Math.max(0.6, 1.8 - trail * 0.22), 0, Math.PI * 2)
            ctx.fillStyle =
              trail === 0
                ? 'rgba(245, 247, 255, 0.98)'
                : `rgba(72, 138, 255, ${(1 - trail / 7) * 0.55})`
            ctx.fill()
          }
        }
        ctx.restore()
      }

      drawOrbitHalf(r * 1.26, r * 0.36, -0.36 + smoothHoverX * 0.09, false, 0.28, 0.1)
      drawOrbitHalf(r * 1.15, r * 0.27, 0.54 - smoothHoverY * 0.09, false, -0.36, 0.55)

      // 4. Planet obsidian sphere body + electric rim
      const bodyGrad = ctx.createRadialGradient(
        cx - r * 0.34,
        cy - r * 0.34,
        r * 0.05,
        cx,
        cy,
        r * 1.02,
      )
      bodyGrad.addColorStop(0, 'rgba(38, 82, 198, 0.42)')
      bodyGrad.addColorStop(0.55, 'rgba(11, 17, 36, 0.9)')
      bodyGrad.addColorStop(0.92, 'rgba(22, 52, 132, 0.65)')
      bodyGrad.addColorStop(1, 'rgba(84, 148, 255, 0.5)')

      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fillStyle = bodyGrad
      ctx.fill()

      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(124, 176, 255, 0.45)'
      ctx.lineWidth = 1.35
      ctx.stroke()

      // 5. Rotating 3D meridians & parallels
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
        ctx.strokeStyle = 'rgba(92, 148, 255, 0.15)'
        ctx.stroke()
      }

      // 6. Continent & ocean points with cursor magnetic ripple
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
        const boost = p.z > 0 && dist < 90 ? Math.pow(1 - dist / 90, 2) : 0
        const shimmer = 0.5 + 0.5 * Math.sin(t * 3.1 + pt.phase)

        projectedPts.push({
          sx: p.sx + (boost > 0 ? (dx / (dist || 1)) * -boost * 6 : 0),
          sy: p.sy + (boost > 0 ? (dy / (dist || 1)) * -boost * 6 : 0),
          z: p.z,
          size: pt.size * p.persp * (1 + boost * 0.9),
          land: pt.land,
          boost,
          shimmer,
        })
      }

      projectedPts.sort((a, b) => a.z - b.z)

      for (let i = 0; i < projectedPts.length; i += 1) {
        const p = projectedPts[i]!
        const depthAlpha = Math.max(0.08, Math.min(1, (p.z + 0.35) / 1.25))
        ctx.beginPath()
        ctx.arc(p.sx, p.sy, p.size, 0, Math.PI * 2)
        if (p.boost > 0.2) {
          ctx.fillStyle = `rgba(245, 247, 255, ${Math.min(1, depthAlpha * (0.75 + p.boost * 0.5))})`
        } else if (p.land) {
          const bright = p.shimmer > 0.84
          ctx.fillStyle = bright
            ? `rgba(232, 242, 255, ${depthAlpha * 0.96})`
            : `rgba(74, 140, 255, ${depthAlpha * 0.88})`
        } else {
          ctx.fillStyle = `rgba(57, 123, 255, ${depthAlpha * 0.28})`
        }
        ctx.fill()
      }

      // 7. Live Great-Circle Signal Arcs from Tel Aviv
      for (let a = 0; a < arcs.length; a += 1) {
        const arc = arcs[a]!
        const projArc = arc.points.map((pt) => project(pt.x, pt.y, pt.z))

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
        ctx.strokeStyle = 'rgba(104, 162, 255, 0.28)'
        ctx.lineWidth = 1.1
        ctx.stroke()

        const prog = (t * arc.speed + arc.offset) % 1
        const headIdx = Math.min(projArc.length - 1, Math.floor(prog * (projArc.length - 1)))
        const tailIdx = Math.max(0, headIdx - 9)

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
        ctx.strokeStyle = 'rgba(245, 247, 255, 0.94)'
        ctx.lineWidth = 2.0
        ctx.stroke()

        const head = projArc[headIdx]!
        if (head && head.z > -0.18) {
          ctx.beginPath()
          ctx.arc(head.sx, head.sy, 2.8, 0, Math.PI * 2)
          ctx.fillStyle = '#F5F7FF'
          ctx.fill()
        }

        const destP = project(arc.dest.x, arc.dest.y, arc.dest.z)
        if (destP.z > 0.05) {
          ctx.beginPath()
          ctx.arc(destP.sx, destP.sy, 2.3, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(176, 206, 255, 0.92)'
          ctx.fill()

          if (prog > 0.82) {
            const ripple = (prog - 0.82) / 0.18
            ctx.beginPath()
            ctx.arc(destP.sx, destP.sy, 3 + ripple * 14, 0, Math.PI * 2)
            ctx.strokeStyle = `rgba(154, 192, 255, ${(1 - ripple) * 0.8})`
            ctx.lineWidth = 1.1
            ctx.stroke()
          }
        }
      }

      // 8. Tel Aviv Beacon
      const tlvP = project(tlvVec.x, tlvVec.y, tlvVec.z)
      if (tlvP.z > -0.05) {
        const pulse = (t * 1.1) % 1
        ctx.beginPath()
        ctx.arc(tlvP.sx, tlvP.sy, 4 + pulse * 20, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(245, 247, 255, ${(1 - pulse) * 0.82})`
        ctx.lineWidth = 1.4
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(tlvP.sx, tlvP.sy, 4.4, 0, Math.PI * 2)
        ctx.fillStyle = '#F5F7FF'
        ctx.fill()

        ctx.font = '500 9.5px "JetBrains Mono", monospace'
        ctx.fillStyle = 'rgba(245, 247, 255, 0.95)'
        ctx.fillText('TLV', tlvP.sx + 8, tlvP.sy + 3)
      }

      // 9. Front orbital tracks + specular highlight
      drawOrbitHalf(r * 1.26, r * 0.36, -0.36 + smoothHoverX * 0.09, true, 0.28, 0.1)
      drawOrbitHalf(r * 1.15, r * 0.27, 0.54 - smoothHoverY * 0.09, true, -0.36, 0.55)

      ctx.beginPath()
      ctx.arc(cx, cy, r, Math.PI * 1.08, Math.PI * 1.52)
      ctx.strokeStyle = 'rgba(245, 247, 255, 0.35)'
      ctx.lineWidth = 1.65
      ctx.stroke()

      rafId = requestAnimationFrame(draw)
    }

    rafId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return (
    <div ref={wrapRef} className={`relative select-none ${className}`}>
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D globe centered on Tel Aviv"
        className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
      />

      {/* Live Orbiting Keyword Pills (БИЗНЕС / ИДЕИ / ИИ / ДАННЫЕ / РОСТ) */}
      {keywords.map((label, idx) => (
        <div
          key={idx}
          ref={(el) => {
            badgeRefs.current[idx] = el
          }}
          style={{ left: 0, top: 0, transform: 'translate3d(-999px, -999px, 0)' }}
          className="pointer-events-auto absolute z-20 inline-flex items-center gap-2 rounded-full border border-[#397BFF]/40 bg-[#0B1020]/88 px-3.5 py-1.5 font-mono-tech text-[10px] font-medium tracking-[0.2em] text-[#E6EEFF] shadow-[0_8px_24px_rgba(12,24,64,0.65)] backdrop-blur-md transition-colors duration-200 hover:border-[#F5F7FF]/65 hover:bg-[#245BFF]/30 hover:text-white sm:text-[11px]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#397BFF] shadow-[0_0_8px_#397BFF]" />
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}

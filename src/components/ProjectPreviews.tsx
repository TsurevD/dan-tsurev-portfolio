import { useEffect, useState } from 'react'
import type { ProjectItem } from '@/data/content'

/**
 * Animated project-specific interactive previews reflecting each venture's real visual identity.
 * Strictly zero fabricated revenue, user counts, or conversion metrics.
 */
export function ProjectPreview({
  projectId,
  hovered,
}: {
  projectId: ProjectItem['id']
  hovered: boolean
}) {
  if (projectId === 'groovetags') return <GrooveTagsPreview hovered={hovered} />
  if (projectId === 'light-of-israel') return <LightOfIsraelPreview hovered={hovered} />
  if (projectId === 'safari-online') return <SafariOnlinePreview hovered={hovered} />
  return <Yofi3DPreview hovered={hovered} />
}

function GrooveTagsPreview({ hovered }: { hovered: boolean }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#060913]">
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            'radial-gradient(circle at 22% 50%, rgba(36,91,255,0.34), transparent 55%), radial-gradient(circle at 82% 40%, rgba(57,123,255,0.22), transparent 50%)',
          opacity: hovered ? 1 : 0.72,
        }}
      />
      <div className="editorial-grid absolute inset-0 opacity-60" />

      {/* Scan beam */}
      <div className="animate-scan-beam pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#397BFF]/20 to-transparent" />

      {/* Live routing pipeline diagram */}
      <div className="relative z-10 flex h-full w-full items-center justify-center px-6">
        <svg viewBox="0 0 420 220" className="h-full w-full max-w-[400px]" aria-hidden="true">
          <defs>
            <linearGradient id="gtLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#245BFF" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#397BFF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#F5F7FF" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          {/* Connections */}
          <path d="M90 60 C150 60, 150 110, 210 110" stroke="url(#gtLine)" strokeWidth="1.5" fill="none" strokeDasharray="5 5">
            <animate attributeName="stroke-dashoffset" values="20;0" dur={hovered ? '1.1s' : '2.2s'} repeatCount="indefinite" />
          </path>
          <path d="M90 110 L210 110" stroke="url(#gtLine)" strokeWidth="1.8" fill="none" strokeDasharray="6 4">
            <animate attributeName="stroke-dashoffset" values="20;0" dur={hovered ? '0.9s' : '1.9s'} repeatCount="indefinite" />
          </path>
          <path d="M90 160 C150 160, 150 110, 210 110" stroke="url(#gtLine)" strokeWidth="1.5" fill="none" strokeDasharray="5 5">
            <animate attributeName="stroke-dashoffset" values="20;0" dur={hovered ? '1.2s' : '2.4s'} repeatCount="indefinite" />
          </path>

          <path d="M210 110 C270 110, 270 68, 332 68" stroke="#397BFF" strokeOpacity="0.7" strokeWidth="1.5" fill="none" />
          <path d="M210 110 C270 110, 270 152, 332 152" stroke="#397BFF" strokeOpacity="0.55" strokeWidth="1.5" fill="none" />

          {/* Moving signal dots */}
          <circle r="3.2" fill="#F5F7FF">
            <animateMotion path="M90 110 L210 110 C270 110, 270 68, 332 68" dur={hovered ? '1.6s' : '2.8s'} repeatCount="indefinite" />
          </circle>
          <circle r="2.6" fill="#397BFF">
            <animateMotion path="M90 60 C150 60, 150 110, 210 110 C270 110, 270 152, 332 152" dur={hovered ? '2s' : '3.4s'} repeatCount="indefinite" />
          </circle>

          {/* Left touchpoint pills */}
          {[
            { y: 60, label: 'QR' },
            { y: 110, label: 'NFC' },
            { y: 160, label: 'LINK' },
          ].map((node) => (
            <g key={node.label}>
              <rect x="28" y={node.y - 16} width="62" height="32" rx="16" fill="#0E1426" stroke="#397BFF" strokeOpacity="0.55" />
              <text x="59" y={node.y + 4} textAnchor="middle" fill="#F5F7FF" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1">
                {node.label}
              </text>
            </g>
          ))}

          {/* Center hub */}
          <circle cx="210" cy="110" r="34" fill="#245BFF" fillOpacity="0.16" stroke="#397BFF" strokeOpacity="0.5">
            <animate attributeName="r" values="32;40;32" dur="3.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="210" cy="110" r="24" fill="#101830" stroke="#7BA4FF" strokeWidth="1.5" />
          <text x="210" y="108" textAnchor="middle" fill="#F5F7FF" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="0.8">
            GTAGS
          </text>
          <text x="210" y="120" textAnchor="middle" fill="#8EB4FF" fontSize="7" fontFamily="JetBrains Mono, monospace">
            ROUTER
          </text>

          {/* Right output pills */}
          <g>
            <rect x="314" y="48" width="84" height="40" rx="10" fill="#0E1426" stroke="#F5F7FF" strokeOpacity="0.22" />
            <text x="356" y="66" textAnchor="middle" fill="#F5F7FF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              DEEP LINK
            </text>
            <text x="356" y="79" textAnchor="middle" fill="#9296A5" fontSize="7" fontFamily="JetBrains Mono, monospace">
              APP / WEB
            </text>
          </g>
          <g>
            <rect x="314" y="132" width="84" height="40" rx="10" fill="#0E1426" stroke="#397BFF" strokeOpacity="0.45" />
            <text x="356" y="150" textAnchor="middle" fill="#8EB4FF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              UTM / GEO
            </text>
            <text x="356" y="163" textAnchor="middle" fill="#9296A5" fontSize="7" fontFamily="JetBrains Mono, monospace">
              ATTRIBUTION
            </text>
          </g>
        </svg>
      </div>

      <div className="absolute bottom-3 left-4 font-mono-tech text-[10px] tracking-[0.2em] text-[#8EB4FF]/80">
        GTAGS.LINK // SMART ROUTING
      </div>
    </div>
  )
}

function LightOfIsraelPreview({ hovered }: { hovered: boolean }) {
  const [pulse, setPulse] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setPulse((prev) => (prev + 1) % 36)
    }, hovered ? 220 : 480)
    return () => window.clearInterval(id)
  }, [hovered])

  const tiles = Array.from({ length: 36 }, (_, i) => {
    const row = Math.floor(i / 9)
    const active = (i * 7 + pulse) % 11 === 0
    const stripeRow = row === 0 || row === 3
    return { i, stripeRow, active, warm: (i + row) % 4 === 0 }
  })

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#070B17]">
      <div
        className="absolute inset-0 transition-transform duration-700"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(57, 123, 255, 0.28), rgba(245, 224, 173, 0.14) 48%, transparent 74%)',
          transform: hovered ? 'scale(1.12)' : 'scale(1)',
        }}
      />

      {/* Photo mosaic backdrop */}
      <div className="relative z-10 grid grid-cols-9 gap-2 px-5 py-6 opacity-85">
        {tiles.map((t) => (
          <div
            key={t.i}
            className="h-6 w-6 rounded-[4px] border transition-all duration-500 sm:h-7 sm:w-7"
            style={{
              borderColor: t.active
                ? 'rgba(255, 240, 200, 0.85)'
                : t.stripeRow
                  ? 'rgba(57, 123, 255, 0.5)'
                  : 'rgba(245, 247, 255, 0.12)',
              background: t.active
                ? t.warm
                  ? 'linear-gradient(135deg, rgba(255,232,175,0.88), rgba(57,123,255,0.5))'
                  : 'linear-gradient(135deg, rgba(245,247,255,0.85), rgba(0,56,184,0.75))'
                : t.stripeRow
                  ? 'rgba(0, 56, 184, 0.42)'
                  : 'rgba(245, 247, 255, 0.06)',
              boxShadow: t.active ? '0 0 16px rgba(255, 232, 175, 0.38)' : 'none',
            }}
          />
        ))}
      </div>

      {/* Glowing Flag of Israel centerpiece emblem */}
      <div
        className="pointer-events-none absolute z-20 flex items-center justify-center rounded-lg border border-white/25 bg-[#F8FAFF]/95 px-4 py-2.5 shadow-[0_12px_40px_rgba(0,56,184,0.55)] transition-transform duration-500"
        style={{ transform: hovered ? 'scale(1.07)' : 'scale(1)' }}
      >
        <svg viewBox="0 0 220 160" className="h-12 w-[66px] sm:h-14 sm:w-[77px]" aria-hidden="true">
          <rect width="220" height="160" rx="6" fill="#F8FAFF" />
          <rect x="0" y="16" width="220" height="24" fill="#0038B8" />
          <rect x="0" y="120" width="220" height="24" fill="#0038B8" />
          <polygon
            points="110,49 136.8,95.5 83.2,95.5"
            fill="none"
            stroke="#0038B8"
            strokeWidth="5.8"
          />
          <polygon
            points="110,111 136.8,64.5 83.2,64.5"
            fill="none"
            stroke="#0038B8"
            strokeWidth="5.8"
          />
        </svg>
      </div>

      <div className="absolute bottom-3 left-4 flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.18em] text-[#DCE7FF]/90">
        <span>LIGHTOFISRAEL.WORLD // AM YISRAEL CHAI</span>
      </div>
    </div>
  )
}

function Yofi3DPreview({ hovered }: { hovered: boolean }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#080B12]">
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            'radial-gradient(circle at 50% 60%, rgba(123, 164, 255, 0.28), transparent 60%)',
          opacity: hovered ? 1 : 0.72,
        }}
      />
      <div className="editorial-grid absolute inset-0 opacity-50" />

      <svg viewBox="0 0 360 220" className="relative z-10 h-full w-full max-w-[360px]" aria-hidden="true">
        {/* Build plate isometric diamond */}
        <polygon
          points="180,192 64,142 180,92 296,142"
          fill="#0D1220"
          stroke="rgba(123,164,255,0.35)"
          strokeWidth="1"
        />
        <line x1="122" y1="117" x2="238" y2="167" stroke="rgba(123,164,255,0.14)" strokeWidth="1" />
        <line x1="238" y1="117" x2="122" y2="167" stroke="rgba(123,164,255,0.14)" strokeWidth="1" />

        {/* Stacked 3D printed layers */}
        {Array.from({ length: 10 }, (_, idx) => {
          const y = 146 - idx * 8
          const halfW = 54 - idx * 1.4
          const halfH = 22 - idx * 0.5
          const isTop = idx === 9
          return (
            <polygon
              key={idx}
              points={`180,${y + halfH} ${180 - halfW},${y} 180,${y - halfH} ${180 + halfW},${y}`}
              fill={isTop ? 'rgba(57,123,255,0.28)' : 'rgba(36,91,255,0.06)'}
              stroke={isTop ? '#F5F7FF' : '#397BFF'}
              strokeOpacity={isTop ? 0.9 : 0.25 + idx * 0.06}
              strokeWidth={isTop ? 1.6 : 1}
            >
              <animate
                attributeName="opacity"
                values="0.28;1;0.28"
                dur={hovered ? '2.2s' : '4s'}
                begin={`${idx * 0.14}s`}
                repeatCount="indefinite"
              />
            </polygon>
          )
        })}

        {/* Floating extruder head */}
        <g>
          <animateTransform
            attributeName="transform"
            type="translate"
            values="-26 0; 26 -8; 0 6; -26 0"
            dur={hovered ? '2.6s' : '5s'}
            repeatCount="indefinite"
          />
          <line x1="180" y1="0" x2="180" y2="54" stroke="#8EB4FF" strokeWidth="1.2" strokeDasharray="3 3" />
          <polygon points="172,44 188,44 180,62" fill="#397BFF" />
          <circle cx="180" cy="64" r="3.5" fill="#F5F7FF" />
        </g>

        {/* NFC ring indicator on side */}
        <g transform="translate(278, 56)" opacity="0.8">
          <circle cx="0" cy="0" r="14" fill="none" stroke="#8EB4FF" strokeOpacity="0.45" />
          <circle cx="0" cy="0" r="22" fill="none" stroke="#397BFF" strokeOpacity="0.22">
            <animate attributeName="r" values="14;26;14" dur="2.8s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0;0.5" dur="2.8s" repeatCount="indefinite" />
          </circle>
          <text x="0" y="3" textAnchor="middle" fill="#F5F7FF" fontSize="7" fontFamily="JetBrains Mono, monospace">
            3D
          </text>
        </g>
      </svg>

      <div className="absolute bottom-3 left-4 font-mono-tech text-[10px] tracking-[0.2em] text-[#A8C2FF]/80">
        YOFI3D // DIGITAL → PHYSICAL
      </div>
    </div>
  )
}

function SafariOnlinePreview({ hovered }: { hovered: boolean }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#070B14]">
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            'radial-gradient(circle at 26% 52%, rgba(57,123,255,0.22), transparent 52%), radial-gradient(circle at 76% 48%, rgba(245,188,92,0.2), transparent 55%)',
          opacity: hovered ? 1 : 0.78,
        }}
      />
      <div className="editorial-grid absolute inset-0 opacity-45" />

      <svg viewBox="0 0 420 220" className="relative z-10 h-full w-full max-w-[400px]" aria-hidden="true">
        {/* Left: A4 Paper Coloring Sheet with 4 CV Corner Markers */}
        <g transform="translate(36, 40)">
          <rect width="102" height="136" rx="6" fill="#0E1424" stroke="#8EB4FF" strokeOpacity="0.45" strokeWidth="1.3" />
          {/* 4 Fiducial CV corner markers */}
          <rect x="8" y="8" width="9" height="9" fill="#397BFF" />
          <rect x="85" y="8" width="9" height="9" fill="#397BFF" />
          <rect x="8" y="119" width="9" height="9" fill="#397BFF" />
          <rect x="85" y="119" width="9" height="9" fill="#397BFF" />

          {/* Stylized 2D lion/giraffe sketch silhouette on sheet */}
          <circle cx="51" cy="58" r="18" fill="rgba(245,188,92,0.16)" stroke="#F5BC5C" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="51" cy="58" r="11" fill="rgba(245,188,92,0.28)" />
          <path d="M36 96 C38 78, 64 78, 66 96 Z" fill="rgba(245,188,92,0.22)" stroke="#F5BC5C" strokeWidth="1.3" />

          {/* Animated camera CV scan laser sweeping down the A4 sheet */}
          <line x1="6" y1="16" x2="96" y2="16" stroke="#F5F7FF" strokeWidth="1.8">
            <animate attributeName="y1" values="14;122;14" dur={hovered ? '1.9s' : '3.2s'} repeatCount="indefinite" />
            <animate attributeName="y2" values="14;122;14" dur={hovered ? '1.9s' : '3.2s'} repeatCount="indefinite" />
          </line>
        </g>

        {/* Animated transfer particles: 2D Paper -> 3D Savanna */}
        <path d="M148 108 C184 82, 206 82, 240 106" stroke="#397BFF" strokeOpacity="0.6" strokeWidth="1.5" fill="none" strokeDasharray="5 5">
          <animate attributeName="stroke-dashoffset" values="20;0" dur={hovered ? '1s' : '2s'} repeatCount="indefinite" />
        </path>
        <circle r="3.2" fill="#F5BC5C">
          <animateMotion path="M148 108 C184 82, 206 82, 240 106" dur={hovered ? '1.3s' : '2.3s'} repeatCount="indefinite" />
        </circle>
        <circle r="2.5" fill="#F5F7FF">
          <animateMotion path="M148 108 C184 82, 206 82, 240 106" begin="0.8s" dur={hovered ? '1.3s' : '2.3s'} repeatCount="indefinite" />
        </circle>

        {/* Right: Living 3D Savanna World (Three.js stage) */}
        <g transform="translate(232, 34)">
          {/* Warm savanna sun */}
          <circle cx="118" cy="34" r="18" fill="rgba(245, 188, 92, 0.28)">
            <animate attributeName="r" values="17;22;17" dur="3.6s" repeatCount="indefinite" />
          </circle>
          <circle cx="118" cy="34" r="11" fill="rgba(245, 208, 132, 0.78)" />

          {/* Isometric 3D terrain grid */}
          <polygon
            points="78,146 8,112 78,78 148,112"
            fill="rgba(22, 42, 84, 0.52)"
            stroke="#5C94FF"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          {/* Flowing river ripple ellipse */}
          <ellipse cx="96" cy="118" rx="22" ry="8" fill="rgba(57,123,255,0.35)" stroke="#8EB4FF" strokeOpacity="0.7">
            <animate attributeName="rx" values="20;25;20" dur="2.6s" repeatCount="indefinite" />
          </ellipse>

          {/* Animated 3D spawned character bobbing on the savanna */}
          <g>
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0; 6 -7; 12 0; 6 -5; 0 0"
              dur={hovered ? '2.1s' : '3.6s'}
              repeatCount="indefinite"
            />
            <ellipse cx="56" cy="110" rx="12" ry="5" fill="rgba(0,0,0,0.45)" />
            <polygon points="56,64 70,92 56,102 42,92" fill="rgba(245,188,92,0.32)" stroke="#F5D084" strokeWidth="1.5" />
            <circle cx="56" cy="58" r="10" fill="rgba(245,188,92,0.75)" stroke="#F5F7FF" strokeWidth="1.3" />
          </g>
        </g>
      </svg>

      <div className="absolute bottom-3 left-4 font-mono-tech text-[10px] tracking-[0.18em] text-[#DCE7FF]/85">
        SAFARI.ONLINE // PAPER SKETCH → 3D WORLD
      </div>
    </div>
  )
}

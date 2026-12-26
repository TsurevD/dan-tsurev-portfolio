import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BrainCircuit,
  BarChart3,
  Cpu,
  ExternalLink,
  Globe2,
  Layers,
  MapPin,
  MessageSquare,
  Rocket,
  Sparkles,
  TrendingUp,
} from 'lucide-react'

function LinkedInIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  )
}
import { SITE_COPY, VERIFIED_LINKS, type Lang, type ProjectItem } from '@/data/content'
import { AmbientParticles } from './AmbientParticles'
import { CaseStudyModal } from './CaseStudyModal'
import { ContactDrawer } from './ContactDrawer'
import { HiggsfieldLab } from './HiggsfieldLab'
import { LoadingCurtain } from './LoadingCurtain'
import { MagneticButton } from './MagneticButton'
import { Navbar } from './Navbar'
import { ParticleSphere } from './ParticleSphere'
import { ProjectPreview } from './ProjectPreviews'

const THINKING_ICONS = [
  TrendingUp,
  Rocket,
  BarChart3,
  Cpu,
  Layers,
  Globe2,
]

export function PortfolioApp() {
  const [lang, setLang] = useState<Lang>('en')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null)
  const [expandedThinkingId, setExpandedThinkingId] = useState<string>('business-opportunities')
  const [contactOpen, setContactOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement | null>(null)
  const lenisRef = useRef<Lenis | null>(null)

  const copy = SITE_COPY[lang]

  // Hydrate saved language preference cleanly after mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('dt_portfolio_lang')
      if (saved === 'en' || saved === 'ru') setLang(saved)
    } catch {
      // Ignore storage errors
    }
  }, [])

  const handleToggleLang = (next: Lang) => {
    setLang(next)
    document.documentElement.lang = next
    document.title = SITE_COPY[next].meta.title
    try {
      window.localStorage.setItem('dt_portfolio_lang', next)
    } catch {
      // Ignore storage errors
    }
  }

  const scrollToSection = (id: string) => {
    if (id === 'top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.1 })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }
    const el = document.getElementById(id)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -88, duration: 1.1 })
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // Smooth scrolling (Lenis) + GSAP ScrollTrigger cinematic reveals
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    gsap.registerPlugin(ScrollTrigger)

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.4,
    })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      // Hero entrance stagger
      gsap.from('.hero-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.55,
      })

      // Subtle hero parallax glow
      gsap.to('.hero-parallax-layer', {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Section reveal blocks
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        })
      })

      // Timeline stagger items
      gsap.from('.timeline-step', {
        x: -24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.11,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.timeline-list',
          start: 'top 82%',
          once: true,
        },
      })

      // Philosophy sequential quote lines
      gsap.from('.philosophy-line', {
        y: 42,
        opacity: 0,
        duration: 0.95,
        stagger: 0.22,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#philosophy',
          start: 'top 72%',
          once: true,
        },
      })

      // Project cards stagger
      gsap.from('.project-card', {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects-grid',
          start: 'top 84%',
          once: true,
        },
      })

      // Thinking cards stagger
      gsap.from('.thinking-card', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.thinking-grid',
          start: 'top 85%',
          once: true,
        },
      })
    }, rootRef)

    return () => {
      ctx.revert()
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const marqueeItems = [
    ...copy.hero.keywords,
    'PRODUCT',
    'ATTRIBUTION',
    'TEL AVIV',
    ...copy.hero.keywords,
    'PRODUCT',
    'ATTRIBUTION',
    'TEL AVIV',
  ]

  return (
    <div ref={rootRef} className="relative min-h-screen overflow-x-clip bg-[#09090D] text-[#F5F7FF]">
      <LoadingCurtain copy={copy.loader} />
      <AmbientParticles />
      <div aria-hidden="true" className="grain-overlay" />

      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        copy={copy.nav}
        onNavigate={scrollToSection}
        onOpenContact={() => setContactOpen(true)}
      />

      <main className="relative z-10">
        {/* ======================== HERO SECTION ======================== */}
        <section
          id="top"
          className="relative flex min-h-screen flex-col justify-between overflow-hidden px-4 pb-10 pt-28 sm:px-8 lg:px-12 lg:pt-32"
        >
          {/* Ambient cobalt background gradients */}
          <div
            aria-hidden="true"
            className="animate-cobalt-drift pointer-events-none absolute -top-40 left-1/2 h-[640px] w-[960px] -translate-x-1/2 rounded-full bg-[#245BFF]/20 blur-[140px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[520px] rounded-full bg-[#397BFF]/12 blur-[130px]"
          />
          <div aria-hidden="true" className="editorial-grid pointer-events-none absolute inset-0 opacity-35" />

          <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy Column */}
            <div className="relative z-20 lg:col-span-7">
              <div className="hero-reveal mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#397BFF]/30 bg-[#245BFF]/10 px-4 py-1.5 font-mono-tech text-[11px] tracking-[0.2em] text-[#8EB4FF]">
                <span className="h-2 w-2 rounded-full bg-[#397BFF] shadow-[0_0_12px_#397BFF]" />
                <span>{copy.hero.eyebrow}</span>
              </div>

              <div className="hero-reveal font-mono-tech text-xs tracking-[0.34em] text-[#9296A5]">
                {copy.hero.name}
              </div>

              <h1 className="hero-reveal font-display mt-3 text-[clamp(2.65rem,6.4vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.04em] text-[#F5F7FF]">
                <span className="block">{copy.hero.headlineLine1}</span>
                <span className="text-electric-gradient mt-1 block">{copy.hero.headlineLine2}</span>
              </h1>

              <p className="hero-reveal mt-6 max-w-xl text-lg font-medium text-[#DCE2F2] sm:text-xl">
                {copy.hero.subtitle}
              </p>

              <p className="hero-reveal mt-3 max-w-lg text-sm leading-relaxed text-[#9296A5] sm:text-base">
                {copy.hero.supporting}
              </p>

              <div className="hero-reveal mt-9 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('projects')
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#245BFF] px-7 py-3.5 text-sm font-semibold text-[#F5F7FF] shadow-[0_0_32px_rgba(36,91,255,0.48)] hover:bg-[#397BFF]"
                >
                  <span>{copy.hero.ctaPrimary}</span>
                  <ArrowDown className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.03] px-7 py-3.5 text-sm font-medium text-[#F5F7FF] backdrop-blur-md hover:border-[#397BFF]/70 hover:bg-[#245BFF]/12"
                >
                  <span>{copy.hero.ctaSecondary}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>

            {/* Right Interactive 3D Sphere + Floating Keywords + Dan Portrait Badge */}
            <div className="hero-parallax-layer relative z-10 flex items-center justify-center lg:col-span-5">
              <div className="relative h-[360px] w-full max-w-[460px] sm:h-[460px]">
                <ParticleSphere className="h-full w-full" />

                {/* Floating Keywords around the sphere */}
                <span
                  className="animate-float-slow glass-panel pointer-events-none absolute left-2 top-8 rounded-full px-3 py-1 font-mono-tech text-[10px] tracking-[0.2em] text-[#8EB4FF]"
                  style={{ animationDelay: '0s' }}
                >
                  {copy.hero.keywords[0]}
                </span>
                <span
                  className="animate-float-slow glass-panel pointer-events-none absolute right-2 top-16 rounded-full px-3 py-1 font-mono-tech text-[10px] tracking-[0.2em] text-[#F5F7FF]"
                  style={{ animationDelay: '1.1s' }}
                >
                  {copy.hero.keywords[1]}
                </span>
                <span
                  className="animate-float-slow glass-panel pointer-events-none absolute -left-1 bottom-24 rounded-full px-3 py-1 font-mono-tech text-[10px] tracking-[0.2em] text-[#DCE2F2]"
                  style={{ animationDelay: '2.2s' }}
                >
                  {copy.hero.keywords[2]}
                </span>
                <span
                  className="animate-float-slow glass-panel pointer-events-none absolute bottom-10 right-3 rounded-full px-3 py-1 font-mono-tech text-[10px] tracking-[0.2em] text-[#8EB4FF]"
                  style={{ animationDelay: '0.7s' }}
                >
                  {copy.hero.keywords[3]}
                </span>
                <span
                  className="animate-float-slow glass-panel pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 rounded-full px-3 py-1 font-mono-tech text-[10px] tracking-[0.2em] text-[#9296A5]"
                  style={{ animationDelay: '1.6s' }}
                >
                  {copy.hero.keywords[4]}
                </span>

                {/* Compact Portrait Medallion anchoring Dan's real photo in the Hero */}
                <div className="glass-panel-cobalt absolute bottom-2 left-1/2 flex w-max max-w-[92%] -translate-x-1/2 items-center gap-3 rounded-2xl p-2 pr-5 shadow-[0_18px_48px_rgba(0,0,0,0.55)] sm:bottom-4">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#397BFF]/40 bg-gradient-to-b from-[#1A2648] to-[#09090D]">
                    <img
                      src="/images/dan-tsurev.webp"
                      alt="Dan Tsurev"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display whitespace-nowrap text-sm font-semibold text-[#F5F7FF]">
                      {copy.hero.portraitCaption}
                    </div>
                    <div className="font-mono-tech whitespace-nowrap text-[10px] tracking-[0.12em] text-[#8EB4FF]">
                      {copy.hero.portraitLocation}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Ticker + Scroll Cue */}
          <div className="relative z-10 mx-auto mt-12 w-full max-w-6xl border-t border-white/10 pt-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="overflow-hidden sm:max-w-[78%]">
                <div className="animate-marquee gap-8 font-mono-tech text-[11px] tracking-[0.28em] text-[#9296A5]/80">
                  {marqueeItems.map((word, idx) => (
                    <span key={`${word}-${idx}`} className="inline-flex items-center gap-8">
                      <span>{word}</span>
                      <span className="h-1 w-1 rounded-full bg-[#397BFF]" />
                    </span>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="inline-flex items-center gap-2 self-start font-mono-tech text-[10px] tracking-[0.22em] text-[#8EB4FF] uppercase transition hover:text-[#F5F7FF] sm:self-auto"
              >
                <span>{copy.hero.scrollHint}</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* ======================== ABOUT ME ======================== */}
        <section id="about" className="relative scroll-mt-24 px-4 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="reveal-up mb-4 font-mono-tech text-xs tracking-[0.24em] text-[#8EB4FF]">
              {copy.about.eyebrow}
            </div>
            <h2 className="reveal-up font-display max-w-4xl text-[clamp(2.2rem,5vw,4.25rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F7FF]">
              {copy.about.headline}
            </h2>

            <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
              {/* Dan's Editorial Studio Portrait */}
              <div className="reveal-up lg:col-span-5">
                <div className="group relative overflow-hidden rounded-[2rem] border border-[#397BFF]/28 bg-gradient-to-b from-[#131C36] via-[#0C101C] to-[#09090D] p-4 shadow-[0_28px_90px_rgba(0,0,0,0.55)]">
                  {/* Subtle cobalt rim lighting behind portrait */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#245BFF]/30 blur-[90px] transition duration-700 group-hover:scale-110 group-hover:bg-[#397BFF]/38"
                  />
                  <div className="editorial-grid pointer-events-none absolute inset-0 opacity-30" />

                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-transparent via-[#0B1226]/30 to-[#09090D]">
                    <img
                      src="/images/dan-tsurev.webp"
                      alt="Dan Tsurev — Entrepreneur & Product Builder in Israel"
                      loading="eager"
                      className="h-full w-full object-contain object-bottom drop-shadow-[0_24px_40px_rgba(36,91,255,0.28)] transition duration-700 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#09090D] via-[#09090D]/60 to-transparent"
                    />
                  </div>

                  <div className="relative z-10 mt-4 flex items-end justify-between gap-4 px-2 pb-1">
                    <div>
                      <span className="inline-block rounded-full border border-[#397BFF]/40 bg-[#245BFF]/18 px-3 py-1 font-mono-tech text-[10px] tracking-[0.18em] text-[#A8C6FF] uppercase">
                        {copy.about.portraitBadge}
                      </span>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#9296A5]">
                        {copy.about.portraitNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Editorial Bio + Timeline */}
              <div className="lg:col-span-7">
                <div className="reveal-up space-y-5 text-base leading-relaxed text-[#C9CFE0] sm:text-lg">
                  {copy.about.paragraphs.map((paragraph, i) => (
                    <p key={i} className={i === 0 ? 'text-[#F5F7FF]' : ''}>
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="reveal-up mt-8 border-l-2 border-[#245BFF] pl-5 font-mono-tech text-xs leading-relaxed tracking-[0.12em] text-[#8EB4FF]">
                  {copy.about.pillarLabel}
                </div>

                {/* Animated Timeline */}
                <div className="mt-12">
                  <div className="mb-6 font-mono-tech text-[11px] tracking-[0.22em] text-[#9296A5]">
                    {copy.about.timelineTitle}
                  </div>
                  <div className="timeline-list relative space-y-4 border-l border-[#397BFF]/25 pl-6 sm:pl-8">
                    {copy.about.timeline.map((step) => (
                      <article
                        key={step.index}
                        className="timeline-step glass-panel relative rounded-2xl p-5 transition duration-300 hover:border-[#397BFF]/50"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-[#397BFF] bg-[#09090D] shadow-[0_0_12px_#397BFF] sm:-left-[39px]"
                        />
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-display text-lg font-semibold text-[#F5F7FF]">
                            <span className="font-mono-tech mr-2.5 text-xs text-[#397BFF]">
                              {step.index}
                            </span>
                            {step.title}
                          </h3>
                          <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#8EB4FF] uppercase">
                            {step.subtitle}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#9296A5]">
                          {step.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {step.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#DCE2F2]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================== MY PHILOSOPHY ======================== */}
        <section
          id="philosophy"
          className="relative flex min-h-screen scroll-mt-24 items-center justify-center overflow-hidden border-y border-white/8 bg-[#06070B] px-4 py-28 sm:px-8 lg:px-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#245BFF]/14 blur-[160px]"
          />
          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <div className="mb-4 font-mono-tech text-xs tracking-[0.26em] text-[#8EB4FF]">
              {copy.philosophy.eyebrow}
            </div>
            <div className="mb-12 font-mono-tech text-[11px] tracking-[0.24em] text-[#9296A5]">
              {copy.philosophy.attribution}
            </div>

            <blockquote className="space-y-4">
              {copy.philosophy.lines.map((line, i) => (
                <p
                  key={i}
                  className={`philosophy-line font-display font-bold leading-[1.06] tracking-[-0.035em] ${
                    i === 2
                      ? 'text-electric-gradient text-[clamp(2.2rem,5.8vw,5rem)]'
                      : 'text-[clamp(1.75rem,4.5vw,3.9rem)] text-[#F5F7FF]'
                  }`}
                >
                  {line}
                </p>
              ))}
            </blockquote>

            {/* Hebrew Original — RTL rendered with Heebo */}
            <div
              dir="rtl"
              lang="he"
              className="mt-14 space-y-2 border-t border-white/10 pt-10 font-hebrew"
            >
              {copy.philosophy.hebrewLines.map((line, i) => (
                <p
                  key={i}
                  className={`philosophy-line text-[clamp(1.25rem,2.6vw,2.15rem)] tracking-[0.01em] ${
                    i === 2 ? 'font-bold text-[#8EB4FF]' : 'font-normal text-[#C9CFE0]/85'
                  }`}
                >
                  {line}
                </p>
              ))}
            </div>

            <p className="philosophy-line mx-auto mt-12 max-w-2xl text-sm leading-relaxed text-[#9296A5] sm:text-base">
              {copy.philosophy.reflection}
            </p>
          </div>
        </section>

        {/* ======================== FEATURED PROJECTS ======================== */}
        <section id="projects" className="relative scroll-mt-24 px-4 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="reveal-up flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="mb-4 font-mono-tech text-xs tracking-[0.24em] text-[#8EB4FF]">
                  {copy.projects.eyebrow}
                </div>
                <h2 className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F7FF]">
                  {copy.projects.headline}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#9296A5]">
                {copy.projects.subtitle}
              </p>
            </div>

            <div className="projects-grid mt-14 grid gap-8">
              {copy.projects.items.map((project, idx) => {
                const isHovered = hoveredProjectId === project.id
                return (
                  <article
                    key={project.id}
                    onMouseEnter={() => setHoveredProjectId(project.id)}
                    onMouseLeave={() => setHoveredProjectId(null)}
                    className="project-card glass-panel group grid overflow-hidden rounded-[2rem] border border-white/10 transition duration-500 hover:border-[#397BFF]/55 lg:grid-cols-12"
                  >
                    {/* Visual Preview Half */}
                    <div
                      className={`relative min-h-[260px] sm:min-h-[320px] lg:col-span-6 ${
                        idx % 2 === 1 ? 'lg:order-2' : ''
                      }`}
                    >
                      <ProjectPreview projectId={project.id} hovered={isHovered} />
                      <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-[#09090D]/75 px-3 py-1 font-mono-tech text-[10px] tracking-[0.2em] text-[#F5F7FF] backdrop-blur-md">
                        PROJECT {project.index}
                      </div>
                    </div>

                    {/* Details Half */}
                    <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#8EB4FF]">
                            {project.displayUrl.toUpperCase()}
                          </span>
                          <span className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono-tech text-[10px] text-[#C9CFE0]">
                            {project.caseStudy.statusLabel}
                          </span>
                        </div>

                        <h3 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#F5F7FF] sm:text-4xl">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#8EB4FF]">{project.tagline}</p>

                        <p className="mt-5 text-base leading-relaxed text-[#C9CFE0]">
                          {project.shortDescription}
                        </p>

                        <div className="mt-5 rounded-xl border border-white/8 bg-white/[0.02] p-4">
                          <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#9296A5]">
                            {copy.projects.focusLabel.toUpperCase()}
                          </div>
                          <div className="mt-1.5 text-sm text-[#DCE2F2]">
                            {project.focus.join(' · ')}
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-tech text-[10px] text-[#B8C0D6]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-3">
                        <MagneticButton
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#245BFF] px-6 py-3 text-sm font-semibold text-[#F5F7FF] shadow-[0_0_24px_rgba(36,91,255,0.4)] hover:bg-[#397BFF]"
                        >
                          <span>{copy.projects.visitLabel}</span>
                          <ExternalLink className="h-4 w-4" />
                        </MagneticButton>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.03] px-5 py-3 text-sm font-medium text-[#F5F7FF] transition hover:border-[#397BFF]/70 hover:bg-[#245BFF]/12"
                        >
                          <span>{copy.projects.caseStudyLabel}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* ======================== AI CREATIVE LAB ======================== */}
        <section
          id="studio"
          className="relative scroll-mt-24 border-y border-white/8 bg-[#07080D] px-4 py-24 sm:px-8 lg:px-12 lg:py-32"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/4 h-[520px] w-[520px] rounded-full bg-[#245BFF]/12 blur-[140px]"
          />
          <div className="relative z-10 mx-auto max-w-6xl">
            <div className="reveal-up mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.24em] text-[#8EB4FF]">
                  <Sparkles className="h-3.5 w-3.5 text-[#397BFF]" />
                  <span>{copy.studio.eyebrow}</span>
                </div>
                <h2 className="font-display text-[clamp(2.1rem,4.8vw,4rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F7FF]">
                  {copy.studio.title}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#9296A5]">
                {copy.studio.subtitle}
              </p>
            </div>

            <div className="reveal-up">
              <HiggsfieldLab copy={copy.studio} />
            </div>
          </div>
        </section>

        {/* ======================== EXPLORE MY THINKING ======================== */}
        <section id="thinking" className="relative scroll-mt-24 px-4 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="reveal-up flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.24em] text-[#8EB4FF]">
                  <BrainCircuit className="h-3.5 w-3.5 text-[#397BFF]" />
                  <span>{copy.thinking.eyebrow}</span>
                </div>
                <h2 className="font-display text-[clamp(2.2rem,5vw,4.1rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F7FF]">
                  {copy.thinking.headline}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#9296A5]">
                {copy.thinking.subtitle}
              </p>
            </div>

            <div className="thinking-grid mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {copy.thinking.items.map((item, idx) => {
                const Icon = THINKING_ICONS[idx % THINKING_ICONS.length]!
                const isExpanded = expandedThinkingId === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setExpandedThinkingId(item.id)}
                    className={`thinking-card flex h-full flex-col justify-between rounded-2xl border p-6 text-left transition duration-300 ${
                      isExpanded
                        ? 'glass-panel-cobalt border-[#397BFF]/55 shadow-[0_18px_50px_rgba(36,91,255,0.16)]'
                        : 'glass-panel border-white/10 hover:border-[#397BFF]/35'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-xs text-[#397BFF]">{item.index}</span>
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                            isExpanded
                              ? 'bg-[#245BFF] text-[#F5F7FF]'
                              : 'bg-white/[0.04] text-[#8EB4FF]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>
                      <h3 className="font-display mt-5 text-xl font-semibold text-[#F5F7FF]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium text-[#8EB4FF]">{item.summary}</p>
                      <p className="mt-3 text-sm leading-relaxed text-[#C9CFE0]/90">
                        {item.editorial}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-4">
                      <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#9296A5]">
                        {copy.thinking.principleLabel.toUpperCase()}
                      </div>
                      <p className="mt-1 text-xs font-medium italic text-[#F5F7FF]">
                        “{item.principle}”
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#9296A5]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        {/* ======================== CONTACT ======================== */}
        <section
          id="contact"
          className="relative scroll-mt-24 border-t border-white/8 bg-[#07090F] px-4 py-24 sm:px-8 lg:px-12 lg:py-32"
        >
          <div className="mx-auto max-w-5xl">
            <div className="reveal-up glass-panel-cobalt relative overflow-hidden rounded-[2.25rem] p-8 sm:p-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#245BFF]/28 blur-[110px]"
              />

              <div className="relative z-10 max-w-2xl">
                <div className="mb-4 font-mono-tech text-xs tracking-[0.24em] text-[#8EB4FF]">
                  {copy.contact.eyebrow}
                </div>
                <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F7FF]">
                  {copy.contact.headline}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#C9CFE0] sm:text-lg">
                  {copy.contact.text}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <MagneticButton
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#245BFF] px-7 py-3.5 text-sm font-semibold text-[#F5F7FF] shadow-[0_0_28px_rgba(36,91,255,0.45)] hover:bg-[#397BFF]"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>{copy.contact.contactBtn}</span>
                  </MagneticButton>

                  <MagneticButton
                    href={VERIFIED_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-[#F5F7FF] hover:border-[#397BFF]/70 hover:bg-[#245BFF]/12"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>{copy.contact.linkedinBtn}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </MagneticButton>

                  <MagneticButton
                    href={VERIFIED_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-[#F5F7FF] hover:border-[#397BFF]/70 hover:bg-[#245BFF]/12"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>{copy.contact.githubBtn}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </MagneticButton>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#9296A5]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#397BFF]" />
                    <span>{copy.contact.locationLabel}</span>
                  </span>
                  <span>{copy.contact.emailNote}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================== FINAL CLOSING ======================== */}
        <section className="relative flex min-h-[58vh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center sm:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-[#245BFF]/16 to-transparent"
          />
          <div className="reveal-up relative z-10 max-w-4xl">
            <div className="mb-4 font-mono-tech text-xs tracking-[0.28em] text-[#8EB4FF]">
              {copy.closing.eyebrow}
            </div>
            <h2 className="font-display text-electric-gradient text-[clamp(2.8rem,8.4vw,6.8rem)] font-bold leading-[0.95] tracking-[-0.045em]">
              {copy.closing.headline}
            </h2>
            <p className="mt-6 text-lg font-medium tracking-[0.04em] text-[#DCE2F2] sm:text-2xl">
              {copy.closing.subline}
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('top')}
              className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 font-mono-tech text-[11px] tracking-[0.2em] text-[#C9CFE0] uppercase transition hover:border-[#397BFF]/60 hover:text-[#F5F7FF]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>{copy.closing.backToTop}</span>
            </button>
          </div>
        </section>
      </main>

      {/* ======================== FOOTER ======================== */}
      <footer className="relative z-10 border-t border-white/10 bg-[#07070B] px-4 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="font-display text-sm font-semibold text-[#F5F7FF]">
              {copy.footer.rights} · {copy.footer.location}
            </div>
            <div className="mt-1 font-mono-tech text-[10px] tracking-[0.14em] text-[#9296A5]">
              {copy.footer.positioning}
            </div>
          </div>

          <div className="flex items-center gap-5 text-xs text-[#9296A5]">
            <a
              href={VERIFIED_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#F5F7FF]"
            >
              LinkedIn
            </a>
            <a
              href={VERIFIED_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#F5F7FF]"
            >
              GitHub
            </a>
            <a
              href={VERIFIED_LINKS.groovetags}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#F5F7FF]"
            >
              GrooveTags
            </a>
            <a
              href={VERIFIED_LINKS.lightOfIsrael}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#F5F7FF]"
            >
              Light of Israel
            </a>
            <a
              href={VERIFIED_LINKS.yofi3d}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#F5F7FF]"
            >
              Yofi3D
            </a>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        project={selectedProject}
        copy={copy.projects}
        onClose={() => setSelectedProject(null)}
      />
      <ContactDrawer
        open={contactOpen}
        copy={copy.contact.drawer}
        onClose={() => setContactOpen(false)}
      />
    </div>
  )
}

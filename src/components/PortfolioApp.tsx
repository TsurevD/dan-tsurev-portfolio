import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUp, ArrowUpRight, MapPin } from 'lucide-react'
import { SITE_COPY, VERIFIED_LINKS, type Lang, type ProjectItem } from '@/data/content'
import { CaseStudyModal } from './CaseStudyModal'
import { ContactDrawer } from './ContactDrawer'
import { HiggsfieldLab } from './HiggsfieldLab'
import { IsraelFlag } from './IsraelFlag'
import { LoadingCurtain } from './LoadingCurtain'
import { MagneticButton } from './MagneticButton'
import { MiniDanRunner } from './MiniDanRunner'
import { Navbar } from './Navbar'
import { ParticleSphere } from './ParticleSphere'
import { ProjectPreview } from './ProjectPreviews'

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2m5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.59-1.2-3.04 0-1.45.76-2.16 1.03-2.46.27-.29.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.91 2.21.08.15.13.32.03.52-.1.2-.15.32-.3.49-.15.17-.31.38-.45.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.13.63-.07.17-.2.73-.85.93-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.13.07.73-.17 1.41z" />
    </svg>
  )
}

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

export function PortfolioApp() {
  const [lang, setLang] = useState<Lang>('en')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null)
  const [activeNoteIndex, setActiveNoteIndex] = useState<number>(0)
  const [contactOpen, setContactOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement | null>(null)
  const lenisRef = useRef<Lenis | null>(null)

  const copy = SITE_COPY[lang]

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('dt_portfolio_lang')
      if (saved === 'en' || saved === 'ru') {
        setLang(saved)
        document.documentElement.lang = saved
        document.title = SITE_COPY[saved].meta.title
      }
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
        lenisRef.current.scrollTo(0, { duration: 1.05 })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }
    const el = document.getElementById(id)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -76, duration: 1.05 })
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    gsap.registerPlugin(ScrollTrigger)

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      touchMultiplier: 1.3,
    })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.07,
        ease: 'power3.out',
        delay: 0.5,
      })

      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        })
      })

      gsap.from('.timeline-row', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.timeline-table',
          start: 'top 85%',
          once: true,
        },
      })

      gsap.from('.philosophy-line', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#philosophy',
          start: 'top 76%',
          once: true,
        },
      })

      gsap.from('.project-row', {
        y: 30,
        opacity: 0,
        duration: 0.78,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects-list',
          start: 'top 86%',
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

  const activeNote = copy.thinking.items[activeNoteIndex] ?? copy.thinking.items[0]!

  return (
    <div ref={rootRef} className="relative min-h-screen overflow-x-clip bg-[#09090D] text-[#F5F7FF]">
      <LoadingCurtain copy={copy.loader} />
      <div aria-hidden="true" className="grain-overlay" />

      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        copy={copy.nav}
        onNavigate={scrollToSection}
        onOpenContact={() => setContactOpen(true)}
      />

      <main className="relative z-10">
        {/* ======================== HERO ======================== */}
        <section
          id="top"
          className="relative flex min-h-screen flex-col justify-between border-b border-white/10 px-4 pb-8 pt-24 sm:px-8 lg:pt-28"
        >
          <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
            {/* Editorial Copy Column */}
            <div className="relative z-20 lg:col-span-6">
              {/* Clean human identity header with Dan's portrait avatar */}
              <div className="hero-reveal mb-8 flex items-center gap-3.5">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-white/15 bg-[#121726]">
                  <img
                    src="/images/dan-tsurev.webp"
                    alt={copy.hero.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="text-sm font-medium text-[#F5F7FF]">{copy.hero.name}</div>
                  <div className="font-mono-tech text-[11px] text-[#9296A5]">
                    {copy.hero.eyebrow}
                  </div>
                </div>
              </div>

              <h1 className="hero-reveal font-display text-[clamp(2.4rem,5.4vw,4.65rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#F5F7FF]">
                <span className="block">{copy.hero.headlineLine1}</span>
                <span className="mt-1 block text-[#397BFF]">{copy.hero.headlineLine2}</span>
              </h1>

              <p className="hero-reveal mt-6 max-w-xl text-base font-medium text-[#E4E8F5] sm:text-lg">
                {copy.hero.subtitle}
              </p>

              <p className="hero-reveal mt-3 max-w-lg text-sm leading-relaxed text-[#9296A5] sm:text-[15px]">
                {copy.hero.supporting}
              </p>

              <div className="hero-reveal mt-9 flex flex-wrap items-center gap-3">
                <MagneticButton
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('projects')
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#245BFF] px-5 py-3 text-sm font-medium text-[#F5F7FF] hover:bg-[#397BFF]"
                >
                  <span>{copy.hero.ctaPrimary}</span>
                  <ArrowDown className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.02] px-5 py-3 text-sm font-medium text-[#F5F7FF] hover:border-white/35 hover:bg-white/[0.05]"
                >
                  <span>{copy.hero.ctaSecondary}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>

            {/* Interactive Active 3D Planet Column */}
            <div className="relative z-10 flex flex-col items-center lg:col-span-6">
              <div className="relative h-[380px] w-full max-w-[540px] sm:h-[490px]">
                <ParticleSphere className="h-full w-full" />
              </div>

              <div className="mt-1 flex w-full max-w-[460px] items-center justify-between px-2 font-mono-tech text-[10px] tracking-[0.12em] text-[#9296A5]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#397BFF]" />
                  <span>{copy.hero.globeOrigin}</span>
                </span>
                <span>{copy.hero.globeHint}</span>
              </div>
            </div>
          </div>

          {/* Clean architectural bottom bar */}
          <div className="mx-auto mt-10 flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono-tech text-[11px] text-[#9296A5]">
              {copy.hero.keywords.map((kw, idx) => (
                <span key={kw} className="inline-flex items-center gap-5">
                  <span>{kw}</span>
                  {idx < copy.hero.keywords.length - 1 && (
                    <span className="text-white/20">/</span>
                  )}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#9296A5] transition hover:text-[#F5F7FF]"
            >
              <span>{copy.hero.scrollHint}</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>

        {/* ======================== 01 — ABOUT ======================== */}
        <section id="about" className="scroll-mt-20 border-b border-white/10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left Editorial Portrait */}
              <div className="reveal-up lg:col-span-5">
                <div className="font-mono-tech mb-6 text-xs text-[#9296A5]">
                  {copy.about.eyebrow}
                </div>

                <figure className="overflow-hidden rounded-xl border border-white/10 bg-[#0D1017]">
                  <div
                    className="relative aspect-[4/5] w-full overflow-hidden"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 26%, rgba(36, 91, 255, 0.22), rgba(13, 16, 23, 0.96) 68%)',
                    }}
                  >
                    <img
                      src="/images/dan-tsurev.webp"
                      alt="Dan Tsurev"
                      loading="eager"
                      className="h-full w-full object-contain object-bottom"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-3 text-xs">
                    <span className="text-[#DCE2F2]">{copy.about.portraitNote}</span>
                    <span className="font-mono-tech shrink-0 text-[11px] text-[#9296A5]">
                      {copy.about.portraitBadge}
                    </span>
                  </figcaption>
                </figure>
              </div>

              {/* Right Narrative & Hairline Index */}
              <div className="lg:col-span-7 lg:pt-10">
                <h2 className="reveal-up font-display text-[clamp(1.95rem,4vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F5F7FF]">
                  {copy.about.headline}
                </h2>

                <div className="reveal-up mt-7 space-y-4 text-[15px] leading-relaxed text-[#C9CFE0] sm:text-base">
                  {copy.about.paragraphs.map((p, i) => (
                    <p key={i} className={i === 0 ? 'text-[#F5F7FF]' : ''}>
                      {p}
                    </p>
                  ))}
                </div>

                <div className="reveal-up mt-7 font-mono-tech text-xs text-[#8EB4FF]">
                  {copy.about.pillarLabel}
                </div>

                {/* Hairline Swiss Table instead of 5 puffy glass cards */}
                <div className="mt-12">
                  <div className="font-mono-tech mb-3 text-xs text-[#9296A5]">
                    {copy.about.timelineTitle}
                  </div>
                  <div className="timeline-table divide-y divide-white/10 border-y border-white/10">
                    {copy.about.timeline.map((step) => (
                      <div
                        key={step.index}
                        className="timeline-row grid gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                      >
                        <div className="sm:col-span-5">
                          <div className="flex items-baseline gap-3">
                            <span className="font-mono-tech text-xs text-[#397BFF]">
                              {step.index}
                            </span>
                            <h3 className="font-display text-base font-medium text-[#F5F7FF]">
                              {step.title}
                            </h3>
                          </div>
                          <div className="font-mono-tech mt-1 pl-7 text-[11px] text-[#9296A5]">
                            {step.subtitle}
                          </div>
                        </div>

                        <div className="sm:col-span-7">
                          <p className="text-sm leading-relaxed text-[#C9CFE0]">
                            {step.description}
                          </p>
                          <div className="mt-2 font-mono-tech text-[11px] text-[#9296A5]">
                            {step.tags.join(' · ')}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================== 02 — PHILOSOPHY ======================== */}
        <section
          id="philosophy"
          className="scroll-mt-20 border-b border-white/10 bg-[#07080C] px-4 py-28 sm:px-8 lg:py-36"
        >
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="font-mono-tech text-xs text-[#9296A5]">
                {copy.philosophy.eyebrow}
              </div>
              <div className="mt-3 text-sm font-medium text-[#DCE2F2]">
                {copy.philosophy.attribution}
              </div>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-[#9296A5]">
                {copy.philosophy.reflection}
              </p>
            </div>

            <div className="lg:col-span-8">
              <blockquote className="space-y-3">
                {copy.philosophy.lines.map((line, i) => (
                  <p
                    key={i}
                    className={`philosophy-line font-display leading-[1.12] tracking-[-0.03em] ${
                      i === 2
                        ? 'pt-2 text-[clamp(1.9rem,4.5vw,3.6rem)] font-semibold text-[#397BFF]'
                        : 'text-[clamp(1.6rem,3.7vw,2.9rem)] font-medium text-[#F5F7FF]'
                    }`}
                  >
                    {line}
                  </p>
                ))}
              </blockquote>

              <div
                dir="rtl"
                lang="he"
                className="mt-10 space-y-1.5 border-t border-white/10 pt-8 font-hebrew"
              >
                {copy.philosophy.hebrewLines.map((line, i) => (
                  <p
                    key={i}
                    className={`philosophy-line text-[clamp(1.2rem,2.2vw,1.75rem)] ${
                      i === 2 ? 'font-semibold text-[#F5F7FF]' : 'text-[#9296A5]'
                    }`}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ======================== 03 — PROJECTS ======================== */}
        <section id="projects" className="scroll-mt-20 border-b border-white/10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="reveal-up flex flex-col justify-between gap-4 pb-12 lg:flex-row lg:items-end">
              <div>
                <div className="font-mono-tech mb-3 text-xs text-[#9296A5]">
                  {copy.projects.eyebrow}
                </div>
                <h2 className="font-display text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#F5F7FF]">
                  {copy.projects.headline}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#9296A5]">
                {copy.projects.subtitle}
              </p>
            </div>

            {/* Numbered architectural project rows */}
            <div className="projects-list divide-y divide-white/10 border-t border-white/10">
              {copy.projects.items.map((project) => {
                const isHovered = hoveredProjectId === project.id
                return (
                  <article
                    key={project.id}
                    onMouseEnter={() => setHoveredProjectId(project.id)}
                    onMouseLeave={() => setHoveredProjectId(null)}
                    className="project-row grid gap-8 py-12 lg:grid-cols-12 lg:items-center"
                  >
                    {/* Index & Domain */}
                    <div className="lg:col-span-2">
                      <div className="font-mono-tech text-sm text-[#397BFF]">{project.index}</div>
                      <div className="font-mono-tech mt-2 text-xs text-[#9296A5]">
                        {project.displayUrl}
                      </div>
                      <div className="mt-1 text-xs text-[#DCE2F2]/70">
                        {project.caseStudy.statusLabel}
                      </div>
                    </div>

                    {/* Description & Actions */}
                    <div className="lg:col-span-5">
                      <h3 className="font-display flex items-center gap-3 text-2xl font-semibold tracking-tight text-[#F5F7FF] sm:text-3xl">
                        <span>{project.title}</span>
                        {project.id === 'light-of-israel' && <IsraelFlag className="h-5 w-7" />}
                      </h3>
                      <p className="mt-1 text-sm text-[#8EB4FF]">{project.tagline}</p>

                      <p className="mt-4 text-[15px] leading-relaxed text-[#C9CFE0]">
                        {project.shortDescription}
                      </p>

                      <div className="mt-4 font-mono-tech text-[11px] text-[#9296A5]">
                        {project.tags.join('  /  ')}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5F7FF] px-4 py-2 text-xs font-medium text-[#09090D] transition hover:bg-white/85"
                        >
                          <span>{copy.projects.visitLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[#F5F7FF] transition hover:border-white/35"
                        >
                          <span>{copy.projects.caseStudyLabel}</span>
                        </button>
                      </div>
                    </div>

                    {/* Interactive Preview Window */}
                    <div className="lg:col-span-5">
                      <div className="h-[230px] overflow-hidden rounded-xl border border-white/10 sm:h-[260px]">
                        <ProjectPreview projectId={project.id} hovered={isHovered} />
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* ======================== 04 — AI CREATIVE LAB ======================== */}
        <section
          id="studio"
          className="scroll-mt-20 border-b border-white/10 bg-[#07080C] px-4 py-24 sm:px-8 lg:py-32"
        >
          <div className="mx-auto max-w-6xl">
            <div className="reveal-up mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <div className="font-mono-tech mb-3 text-xs text-[#9296A5]">
                  {copy.studio.eyebrow}
                </div>
                <h2 className="font-display text-[clamp(1.9rem,4vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F7FF]">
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

        {/* ======================== 05 — FIELD NOTES (SPLIT READER) ======================== */}
        <section id="thinking" className="scroll-mt-20 border-b border-white/10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="reveal-up mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <div className="font-mono-tech mb-3 text-xs text-[#9296A5]">
                  {copy.thinking.eyebrow}
                </div>
                <h2 className="font-display text-[clamp(1.95rem,4vw,3.2rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F7FF]">
                  {copy.thinking.headline}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#9296A5]">
                {copy.thinking.subtitle}
              </p>
            </div>

            {/* Editorial Master-Detail Reader (Zero repetitive SaaS icon cards!) */}
            <div className="reveal-up grid overflow-hidden rounded-xl border border-white/10 lg:grid-cols-12">
              <div className="divide-y divide-white/10 border-b border-white/10 lg:col-span-5 lg:border-b-0 lg:border-r">
                {copy.thinking.items.map((item, idx) => {
                  const active = idx === activeNoteIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveNoteIndex(idx)}
                      className={`flex w-full items-baseline justify-between gap-4 px-5 py-4 text-left transition sm:px-6 ${
                        active
                          ? 'bg-white/[0.04] text-[#F5F7FF]'
                          : 'text-[#9296A5] hover:bg-white/[0.02] hover:text-[#DCE2F2]'
                      }`}
                    >
                      <div className="flex items-baseline gap-3.5">
                        <span
                          className={`font-mono-tech text-xs ${
                            active ? 'text-[#397BFF]' : 'text-[#9296A5]/60'
                          }`}
                        >
                          {item.index}
                        </span>
                        <span className="font-display text-[15px] font-medium">{item.title}</span>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 shrink-0 rounded-full transition ${
                          active ? 'bg-[#397BFF]' : 'bg-transparent'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>

              <div className="flex flex-col justify-between bg-[#0C0E14] p-7 sm:p-10 lg:col-span-7">
                <div>
                  <div className="font-mono-tech text-xs text-[#397BFF]">
                    {activeNote.index} / 0{copy.thinking.items.length}
                  </div>
                  <h3 className="font-display mt-3 text-2xl font-semibold text-[#F5F7FF] sm:text-3xl">
                    {activeNote.title}
                  </h3>
                  <p className="mt-2 text-base font-medium text-[#DCE2F2]">{activeNote.summary}</p>
                  <p className="mt-5 text-[15px] leading-relaxed text-[#9296A5] sm:text-base">
                    {activeNote.editorial}
                  </p>
                </div>

                <div className="mt-10 border-t border-white/10 pt-5">
                  <div className="font-mono-tech text-[11px] text-[#9296A5]">
                    {copy.thinking.principleLabel}
                  </div>
                  <p className="font-serif-editorial mt-1 text-xl italic text-[#F5F7FF] sm:text-2xl">
                    “{activeNote.principle}”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================== 06 — CONTACT ======================== */}
        <section id="contact" className="scroll-mt-20 border-b border-white/10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-end">
            <div className="reveal-up lg:col-span-7">
              <div className="font-mono-tech mb-3 text-xs text-[#9296A5]">
                {copy.contact.eyebrow}
              </div>
              <h2 className="font-display text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F7FF]">
                {copy.contact.headline}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#9296A5]">
                {copy.contact.text}
              </p>
            </div>

            <div className="reveal-up flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
              <div className="flex flex-wrap gap-3">
                <a
                  href={VERIFIED_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#245BFF] px-5 py-3 text-sm font-medium text-[#F5F7FF] transition hover:bg-[#397BFF]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{copy.contact.whatsappBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-sm font-medium text-[#F5F7FF] transition hover:border-white/35"
                >
                  <span>{copy.contact.contactBtn}</span>
                </button>

                <a
                  href={VERIFIED_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-sm font-medium text-[#F5F7FF] transition hover:border-white/35"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>{copy.contact.linkedinBtn}</span>
                </a>

                <a
                  href={VERIFIED_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-sm font-medium text-[#F5F7FF] transition hover:border-white/35"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>{copy.contact.githubBtn}</span>
                </a>
              </div>

              <div className="flex items-center gap-4 text-xs text-[#9296A5]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#397BFF]" />
                  <span>{copy.contact.locationLabel}</span>
                </span>
                <span>·</span>
                <span>{copy.contact.emailNote}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ======================== CLOSING ======================== */}
        <section className="px-4 py-24 sm:px-8 lg:py-28">
          <div className="reveal-up mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono-tech text-xs text-[#9296A5]">{copy.closing.eyebrow}</div>
              <h2 className="font-display mt-2 text-[clamp(2.3rem,6vw,4.8rem)] font-semibold leading-[1] tracking-[-0.035em] text-[#F5F7FF]">
                {copy.closing.headline}
              </h2>
              <p className="font-serif-editorial mt-3 text-2xl italic text-[#9296A5] sm:text-3xl">
                {copy.closing.subline}
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('top')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 px-4 py-2.5 font-mono-tech text-xs text-[#C9CFE0] transition hover:border-white/30 hover:text-[#F5F7FF]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>{copy.closing.backToTop}</span>
            </button>
          </div>
        </section>
      </main>

      {/* ======================== FOOTER ======================== */}
      <footer className="relative z-10 border-t border-white/10 px-4 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#9296A5]">
            <span className="font-medium text-[#F5F7FF]">{copy.footer.rights}</span>
            <span>·</span>
            <span>{copy.footer.location}</span>
            <span>·</span>
            <span>{copy.footer.positioning}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#9296A5]">
            <a
              href={VERIFIED_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#F5F7FF]"
            >
              WhatsApp ({VERIFIED_LINKS.phoneDisplay})
            </a>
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

      <MiniDanRunner lang={lang} />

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

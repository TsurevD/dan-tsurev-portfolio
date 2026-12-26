import { useEffect } from 'react'
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react'
import type { ProjectItem, SiteCopy } from '@/data/content'

export function CaseStudyModal({
  project,
  copy,
  onClose,
}: {
  project: ProjectItem | null
  copy: SiteCopy['projects']
  onClose: () => void
}) {
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#05060A]/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="studio-scroll relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-[#397BFF]/25 bg-[#0C0E16] p-6 shadow-[0_32px_120px_rgba(0,0,0,0.75)] sm:rounded-3xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Accent top glow */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
          }}
        />

        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-3 font-mono-tech text-xs tracking-[0.2em] text-[#8EB4FF]">
              <span>PROJECT {project.index}</span>
              <span className="h-1 w-1 rounded-full bg-[#397BFF]" />
              <span>{project.caseStudy.statusLabel.toUpperCase()}</span>
            </div>
            <h3
              id="case-study-title"
              className="font-display text-3xl font-bold tracking-tight text-[#F5F7FF] sm:text-4xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-base text-[#9296A5]">{project.tagline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeLabel}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#F5F7FF] transition hover:border-[#397BFF]/60 hover:bg-[#245BFF]/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-7">
          <div className="grid gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-5 sm:grid-cols-2">
            <div>
              <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#9296A5]">
                ROLE
              </div>
              <div className="mt-1 text-sm font-medium text-[#F5F7FF]">
                {project.caseStudy.role}
              </div>
            </div>
            <div>
              <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#9296A5]">
                {copy.focusLabel.toUpperCase()}
              </div>
              <div className="mt-1 text-sm text-[#DCE4FF]">{project.focus.join(' · ')}</div>
            </div>
          </div>

          <section>
            <h4 className="font-mono-tech text-xs tracking-[0.18em] text-[#8EB4FF]">
              {copy.overviewLabel.toUpperCase()}
            </h4>
            <p className="mt-2 leading-relaxed text-[#DCE2F2]">{project.caseStudy.overview}</p>
          </section>

          <div className="grid gap-6 sm:grid-cols-2">
            <section className="rounded-2xl border border-white/8 bg-[#090B12] p-5">
              <h4 className="font-mono-tech text-xs tracking-[0.18em] text-[#9296A5]">
                {copy.problemLabel.toUpperCase()}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#C9CFE0]">
                {project.caseStudy.problem}
              </p>
            </section>

            <section className="rounded-2xl border border-[#397BFF]/20 bg-[#0D1326]/60 p-5">
              <h4 className="font-mono-tech text-xs tracking-[0.18em] text-[#8EB4FF]">
                {copy.approachLabel.toUpperCase()}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#DCE2F2]">
                {project.caseStudy.approach}
              </p>
            </section>
          </div>

          <section>
            <h4 className="font-mono-tech text-xs tracking-[0.18em] text-[#8EB4FF]">
              {copy.highlightsLabel.toUpperCase()}
            </h4>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {project.caseStudy.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] p-3.5 text-sm text-[#DCE2F2]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#397BFF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-tech text-[11px] text-[#B8C0D6]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#245BFF] px-6 py-3 text-sm font-semibold text-[#F5F7FF] shadow-[0_0_28px_rgba(36,91,255,0.45)] transition hover:bg-[#397BFF]"
            >
              <span>{copy.visitLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-[#DCE2F2] transition hover:border-white/35"
            >
              {copy.closeLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

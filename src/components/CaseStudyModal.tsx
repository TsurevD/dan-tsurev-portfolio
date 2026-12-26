import { useEffect } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import type { ProjectItem, SiteCopy } from '@/data/content'
import { IsraelFlag } from './IsraelFlag'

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
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="studio-scroll relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-white/12 bg-[#0C0E14] p-6 shadow-2xl sm:rounded-xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="font-mono-tech text-xs text-[#9296A5]">
              {copy.projectPrefix} {project.index} · {project.caseStudy.statusLabel}
            </div>
            <h3
              id="case-study-title"
              className="font-display mt-1.5 flex items-center gap-2.5 text-2xl font-semibold tracking-tight text-[#F5F7FF] sm:text-3xl"
            >
              <span>{project.title}</span>
              {project.id === 'light-of-israel' && <IsraelFlag className="h-5 w-7" />}
            </h3>
            <p className="mt-1 text-sm text-[#9296A5]">{project.tagline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeLabel}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 text-[#9296A5] transition hover:border-white/30 hover:text-[#F5F7FF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div className="grid gap-4 border-b border-white/10 pb-6 sm:grid-cols-2">
            <div>
              <div className="font-mono-tech text-[11px] text-[#9296A5]">{copy.roleLabel}</div>
              <div className="mt-1 text-sm font-medium text-[#F5F7FF]">
                {project.caseStudy.role}
              </div>
            </div>
            <div>
              <div className="font-mono-tech text-[11px] text-[#9296A5]">{copy.focusLabel}</div>
              <div className="mt-1 text-sm text-[#DCE2F2]">{project.focus.join(' · ')}</div>
            </div>
          </div>

          <section>
            <h4 className="font-mono-tech text-xs text-[#9296A5]">{copy.overviewLabel}</h4>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#F5F7FF]">
              {project.caseStudy.overview}
            </p>
          </section>

          <div className="grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
            <section>
              <h4 className="font-mono-tech text-xs text-[#9296A5]">{copy.problemLabel}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#C9CFE0]">
                {project.caseStudy.problem}
              </p>
            </section>

            <section>
              <h4 className="font-mono-tech text-xs text-[#9296A5]">{copy.approachLabel}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#C9CFE0]">
                {project.caseStudy.approach}
              </p>
            </section>
          </div>

          <section className="border-t border-white/10 pt-6">
            <h4 className="font-mono-tech text-xs text-[#9296A5]">{copy.highlightsLabel}</h4>
            <ul className="mt-3 space-y-2">
              {project.caseStudy.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#DCE2F2]">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#397BFF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#245BFF] px-5 py-2.5 text-sm font-medium text-[#F5F7FF] transition hover:bg-[#397BFF]"
            >
              <span>{copy.visitLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/12 px-4 py-2.5 text-sm text-[#C9CFE0] transition hover:border-white/30 hover:text-[#F5F7FF]"
            >
              {copy.closeLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

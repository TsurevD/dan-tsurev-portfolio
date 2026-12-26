import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import type { Lang, SiteCopy } from '@/data/content'
import { MagneticButton } from './MagneticButton'

export function Navbar({
  lang,
  onToggleLang,
  copy,
  onNavigate,
  onOpenContact,
}: {
  lang: Lang
  onToggleLang: (next: Lang) => void
  copy: SiteCopy['nav']
  onNavigate: (id: string) => void
  onOpenContact: () => void
}) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 36)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [menuOpen])

  const links = [
    { id: 'about', label: copy.about },
    { id: 'philosophy', label: copy.philosophy },
    { id: 'projects', label: copy.projects },
    { id: 'studio', label: copy.studio },
    { id: 'thinking', label: copy.thinking },
    { id: 'contact', label: copy.contact },
  ]

  const handleLinkClick = (id: string) => {
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <>
      {/* Ultra-thin electric scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#245BFF] via-[#397BFF] to-[#F5F7FF]"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'glass-panel border-white/12 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
              : 'border border-transparent bg-transparent'
          }`}
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              handleLinkClick('top')
            }}
            className="flex items-center gap-2.5"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#397BFF]/45 bg-[#245BFF]/20 font-display text-xs font-bold tracking-tight text-[#F5F7FF]">
              DT
            </span>
            <span className="font-display text-sm font-semibold tracking-[0.06em] text-[#F5F7FF]">
              DAN TSUREV
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick(link.id)
                }}
                className="text-xs font-medium tracking-[0.08em] text-[#9296A5] uppercase transition hover:text-[#F5F7FF]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Language Toggle */}
            <div
              role="group"
              aria-label="Language"
              className="flex items-center rounded-full border border-white/12 bg-white/[0.03] p-0.5 font-mono-tech text-[11px]"
            >
              {(['en', 'ru'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onToggleLang(code)}
                  className={`rounded-full px-2.5 py-1 uppercase transition ${
                    lang === code
                      ? 'bg-[#245BFF] font-semibold text-[#F5F7FF]'
                      : 'text-[#9296A5] hover:text-[#F5F7FF]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <MagneticButton
              type="button"
              onClick={onOpenContact}
              className="hidden rounded-full bg-[#F5F7FF] px-4 py-2 text-xs font-semibold text-[#09090D] transition hover:bg-[#397BFF] hover:text-[#F5F7FF] sm:inline-flex"
            >
              {copy.cta}
            </MagneticButton>

            <button
              type="button"
              aria-label={menuOpen ? copy.menuClose : copy.menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#F5F7FF] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen navigation overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-30 flex flex-col justify-between bg-[#09090D]/98 px-6 pb-10 pt-28 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-3">
            {links.map((link, idx) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick(link.id)
                }}
                className="flex items-baseline gap-4 border-b border-white/8 py-3 font-display text-3xl font-semibold text-[#F5F7FF] transition hover:text-[#397BFF]"
              >
                <span className="font-mono-tech text-xs text-[#397BFF]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              onOpenContact()
            }}
            className="w-full rounded-full bg-[#245BFF] py-4 text-sm font-semibold text-[#F5F7FF] shadow-[0_0_28px_rgba(36,91,255,0.45)]"
          >
            {copy.cta}
          </button>
        </div>
      )}
    </>
  )
}

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import type { Lang, SiteCopy } from '@/data/content'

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
      setScrolled(y > 20)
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
    { id: 'thinking', label: copy.thinking },
    { id: 'contact', label: copy.contact },
  ]

  const handleLinkClick = (id: string) => {
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#245BFF]"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled ? 'nav-glass' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              handleLinkClick('top')
            }}
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F5F7FF]"
          >
            <span className="h-2 w-2 rounded-full bg-[#245BFF]" />
            <span className="font-display">
              {lang === 'ru' ? 'Дан Цурьев' : 'Dan Tsurev'}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick(link.id)
                }}
                className="text-[13px] text-[#9296A5] transition-colors hover:text-[#F5F7FF]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label="Language"
              className="flex items-center rounded-md border border-white/10 bg-white/[0.02] p-0.5 font-mono-tech text-[11px]"
            >
              {(['en', 'ru'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onToggleLang(code)}
                  className={`rounded-[5px] px-2 py-1 uppercase transition ${
                    lang === code
                      ? 'bg-white/12 font-medium text-[#F5F7FF]'
                      : 'text-[#9296A5] hover:text-[#F5F7FF]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              className="hidden rounded-lg bg-[#F5F7FF] px-3.5 py-1.5 text-xs font-medium text-[#09090D] transition hover:bg-white/85 sm:inline-flex"
            >
              {copy.cta}
            </button>

            <button
              type="button"
              aria-label={menuOpen ? copy.menuClose : copy.menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 text-[#F5F7FF] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-30 flex flex-col justify-between bg-[#09090D] px-6 pb-10 pt-24 lg:hidden">
          <nav className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {links.map((link, idx) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick(link.id)
                }}
                className="flex items-baseline justify-between py-4 font-display text-2xl font-medium text-[#F5F7FF]"
              >
                <span>{link.label}</span>
                <span className="font-mono-tech text-xs text-[#9296A5]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              onOpenContact()
            }}
            className="w-full rounded-lg bg-[#245BFF] py-3.5 text-sm font-medium text-[#F5F7FF]"
          >
            {copy.cta}
          </button>
        </div>
      )}
    </>
  )
}

import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy, X } from 'lucide-react'
import { VERIFIED_LINKS, type SiteCopy } from '@/data/content'

export function ContactDrawer({
  open,
  copy,
  onClose,
}: {
  open: boolean
  copy: SiteCopy['contact']['drawer']
  onClose: () => void
}) {
  const [name, setName] = useState('')
  const [topic, setTopic] = useState(copy.topics[0] ?? '')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setTopic(copy.topics[0] ?? '')
  }, [copy.topics])

  useEffect(() => {
    if (!open) return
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
  }, [open, onClose])

  if (!open) return null

  const formattedDraft = [
    `Hi Dan,`,
    name.trim() ? `I'm ${name.trim()}.` : null,
    topic ? `Topic: ${topic}` : null,
    '',
    message.trim() || "I'd love to connect and explore an idea together.",
  ]
    .filter((line) => line !== null)
    .join('\n')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedDraft)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      // Fallback ignored cleanly if clipboard permissions are blocked
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#05060A]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="studio-scroll relative flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-[#397BFF]/25 bg-[#0C0E16] p-6 shadow-[-24px_0_80px_rgba(0,0,0,0.65)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 id="contact-drawer-title" className="font-display text-2xl font-bold text-[#F5F7FF]">
              {copy.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9296A5]">{copy.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#F5F7FF] transition hover:border-[#397BFF]/60"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 space-y-5">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block font-mono-tech text-[11px] tracking-[0.14em] text-[#9296A5]">
              {copy.nameLabel.toUpperCase()}
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={copy.namePlaceholder}
              className="w-full rounded-xl border border-white/12 bg-[#09090D] px-4 py-3 text-sm text-[#F5F7FF] placeholder:text-[#9296A5]/50 focus:border-[#397BFF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-topic" className="mb-1.5 block font-mono-tech text-[11px] tracking-[0.14em] text-[#9296A5]">
              {copy.topicLabel.toUpperCase()}
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-xl border border-white/12 bg-[#09090D] px-4 py-3 text-sm text-[#F5F7FF] focus:border-[#397BFF] focus:outline-none"
            >
              {copy.topics.map((t) => (
                <option key={t} value={t} className="bg-[#0C0E16]">
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-1.5 block font-mono-tech text-[11px] tracking-[0.14em] text-[#9296A5]">
              {copy.messageLabel.toUpperCase()}
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={copy.messagePlaceholder}
              className="w-full resize-none rounded-xl border border-white/12 bg-[#09090D] px-4 py-3 text-sm leading-relaxed text-[#F5F7FF] placeholder:text-[#9296A5]/50 focus:border-[#397BFF] focus:outline-none"
            />
          </div>

          <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
            <div className="mb-1 font-mono-tech text-[10px] tracking-[0.18em] text-[#8EB4FF]">
              DRAFT PREVIEW
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#C9CFE0]">
              {formattedDraft}
            </pre>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#397BFF]/45 bg-[#245BFF]/15 px-5 py-3 text-sm font-medium text-[#F5F7FF] transition hover:bg-[#245BFF]/30"
            >
              {copied ? <Check className="h-4 w-4 text-[#8EB4FF]" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? copy.copiedBtn : copy.copyBtn}</span>
            </button>
            <a
              href={VERIFIED_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#245BFF] px-5 py-3 text-sm font-semibold text-[#F5F7FF] shadow-[0_0_24px_rgba(36,91,255,0.4)] transition hover:bg-[#397BFF]"
            >
              <span>{copy.openLinkedinBtn}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <p className="text-xs leading-relaxed text-[#9296A5]/80">{copy.disclaimer}</p>
        </div>
      </div>
    </div>
  )
}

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
    topic ? `Re: ${topic}` : null,
    '',
    message.trim() || "I'd love to connect.",
  ]
    .filter((line) => line !== null)
    .join('\n')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedDraft)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      // Ignore clipboard restriction
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="studio-scroll relative flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-white/12 bg-[#0C0E14] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <h3 id="contact-drawer-title" className="font-display text-xl font-semibold text-[#F5F7FF]">
              {copy.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#9296A5]">{copy.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 text-[#9296A5] transition hover:text-[#F5F7FF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-xs text-[#9296A5]">
              {copy.nameLabel}
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={copy.namePlaceholder}
              className="w-full rounded-lg border border-white/12 bg-[#09090D] px-3.5 py-2.5 text-sm text-[#F5F7FF] placeholder:text-[#9296A5]/45 focus:border-[#397BFF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-topic" className="mb-1.5 block text-xs text-[#9296A5]">
              {copy.topicLabel}
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-lg border border-white/12 bg-[#09090D] px-3.5 py-2.5 text-sm text-[#F5F7FF] focus:border-[#397BFF] focus:outline-none"
            >
              {copy.topics.map((t) => (
                <option key={t} value={t} className="bg-[#0C0E14]">
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-1.5 block text-xs text-[#9296A5]">
              {copy.messageLabel}
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={copy.messagePlaceholder}
              className="w-full resize-none rounded-lg border border-white/12 bg-[#09090D] px-3.5 py-2.5 text-sm leading-relaxed text-[#F5F7FF] placeholder:text-[#9296A5]/45 focus:border-[#397BFF] focus:outline-none"
            />
          </div>

          <div className="rounded-lg border border-white/8 bg-[#09090D] p-3.5">
            <div className="mb-1 font-mono-tech text-[10px] text-[#9296A5]">
              {copy.draftLabel}
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#C9CFE0]">
              {formattedDraft}
            </pre>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <a
              href={`${VERIFIED_LINKS.whatsapp}?text=${encodeURIComponent(formattedDraft)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#245BFF] px-4 py-2.5 text-sm font-medium text-[#F5F7FF] transition hover:bg-[#397BFF]"
            >
              <span>{copy.openWhatsappBtn} ({VERIFIED_LINKS.phoneDisplay})</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-[#F5F7FF] transition hover:border-white/30"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#397BFF]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? copy.copiedBtn : copy.copyBtn}</span>
              </button>
              <a
                href={VERIFIED_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-[#F5F7FF] transition hover:border-white/30"
              >
                <span>{copy.openLinkedinBtn}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#9296A5]/80">{copy.disclaimer}</p>
        </div>
      </div>
    </div>
  )
}

import { useRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode } from 'react'

type MagneticCommon = {
  children: ReactNode
  strength?: number
  className?: string
}

type MagneticButtonProps = MagneticCommon &
  (
    | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
    | (ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined })
  )

/**
 * Tactile magnetic button/link with smooth spring-back on desktop fine pointers.
 */
export function MagneticButton(props: MagneticButtonProps) {
  const { children, strength = 0.24, className = '', ...rest } = props
  const elRef = useRef<HTMLElement | null>(null)

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (typeof window === 'undefined') return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = elRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
  }

  const handleLeave = () => {
    const el = elRef.current
    if (!el) return
    el.style.transform = 'translate3d(0, 0, 0)'
  }

  const baseClass = `transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${className}`

  if ('href' in props && props.href) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a
        ref={(node) => {
          elRef.current = node
        }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={baseClass}
        {...anchorProps}
      >
        {children}
      </a>
    )
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button
      ref={(node) => {
        elRef.current = node
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={baseClass}
      {...buttonProps}
    >
      {children}
    </button>
  )
}

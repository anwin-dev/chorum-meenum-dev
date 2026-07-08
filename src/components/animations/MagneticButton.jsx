import { useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { cn } from '@/lib/utils'

export default function MagneticButton({
  children,
  to,
  href,
  className,
  variant = 'primary',
  onClick,
  type = 'button',
}) {
  const ref = useRef(null)

  const variants = {
    primary:
      'bg-[var(--color-primary)] text-[var(--color-primary-foreground)] hover:bg-[var(--color-primary-hover)] active:bg-[var(--color-primary-active)] hover:shadow-[var(--shadow-primary)]',
    secondary:
      'bg-[var(--color-secondary)] text-[var(--color-secondary-foreground)] hover:bg-[var(--color-secondary-hover)] active:bg-[var(--color-secondary-active)] hover:shadow-[var(--shadow-secondary)]',
    outline:
      'border border-[var(--color-primary)]/40 text-[var(--color-foreground)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 hover:shadow-[0_0_30px_rgba(234,219,33,0.15)]',
    ghost:
      'text-[var(--color-cream)] hover:text-[var(--color-primary)]',
  }

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(el, { x: x * 0.3, y: y * 0.3, duration: 0.4, ease: 'power2.out' })
  }

  const handleMouseLeave = () => {
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.5)' })
  }

  const classes = cn(
    'focus-ring relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-4 text-sm font-medium uppercase tracking-[0.15em] transition-all duration-500 gpu',
    variants[variant],
    className,
  )

  const content = (
    <span ref={ref} className="relative z-10" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      {children}
    </span>
  )

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {content}
    </button>
  )
}

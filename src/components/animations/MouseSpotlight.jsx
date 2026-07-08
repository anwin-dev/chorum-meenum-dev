import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

export default function MouseSpotlight({ className }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const handleMove = (e) => {
      el.style.setProperty('--mouse-x', `${e.clientX}px`)
      el.style.setProperty('--mouse-y', `${e.clientY}px`)
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        'pointer-events-none fixed inset-0 z-[1] opacity-40 mix-blend-soft-light transition-opacity duration-300',
        className,
      )}
      style={{
        background:
          'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(234,219,33,0.09), transparent 60%)',
      }}
    />
  )
}

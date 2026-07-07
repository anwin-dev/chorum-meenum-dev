import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

export default function HeroSpotlight({ className }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let tx = x
    let ty = y
    let raf

    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
    }

    const tick = () => {
      x += (tx - x) * 0.08
      y += (ty - y) * 0.08
      el.style.setProperty('--mx', `${x}px`)
      el.style.setProperty('--my', `${y}px`)
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      className={cn('pointer-events-none absolute inset-0 z-[15]', className)}
      style={{
        background:
          'radial-gradient(500px circle at var(--mx,50%) var(--my,50%), rgba(214,167,78,0.07), transparent 65%)',
      }}
    />
  )
}

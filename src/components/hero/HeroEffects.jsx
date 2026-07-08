import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: 5 + ((i * 19) % 90),
  y: 10 + ((i * 23) % 80),
  size: 1 + (i % 2),
  dur: 9 + (i % 5),
  delay: i * 0.45,
  brand: i % 2 === 0 ? 'primary' : 'secondary',
}))

/**
 * Ambient overlay effects — particles, fog, steam, brand light.
 * Sits above the video + gradients, below typography.
 */
export default function HeroEffects() {
  const rootRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.hero-fx-orb', {
        x: 20,
        y: -15,
        duration: 14,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to('.hero-fx-orb-2', {
        x: -18,
        y: 12,
        duration: 18,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to('.hero-fx-fog', {
        y: -12,
        duration: 11,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="pointer-events-none absolute inset-0 z-[4] overflow-hidden">
      <div className="hero-fx-orb absolute -left-[8%] top-[18%] h-[50vh] w-[50vh] rounded-full bg-[radial-gradient(circle,rgba(234,219,33,0.12)_0%,transparent_70%)]" />
      <div className="hero-fx-orb-2 absolute -right-[6%] bottom-[12%] h-[40vh] w-[40vh] rounded-full bg-[radial-gradient(circle,rgba(44,227,20,0.1)_0%,transparent_70%)]" />

      <div className="hero-fx-fog absolute inset-0 bg-[radial-gradient(ellipse_at_50%_90%,rgba(234,219,33,0.05)_0%,transparent_50%)]" />

      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full animate-float"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: 0.22,
            background: p.brand === 'primary' ? 'var(--color-primary)' : 'var(--color-secondary)',
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      {[0, 1].map((i) => (
        <div
          key={i}
          className="absolute animate-steam rounded-full bg-gradient-to-t from-white/[0.04] to-transparent blur-2xl"
          style={{
            left: `${32 + i * 22}%`,
            bottom: `${12 + i * 4}%`,
            width: 90 + i * 35,
            height: 160 + i * 50,
            animationDuration: `${8 + i * 2}s`,
            animationDelay: `${i * 2.5}s`,
          }}
        />
      ))}

      <div className="noise-overlay absolute inset-0 opacity-30" />
    </div>
  )
}

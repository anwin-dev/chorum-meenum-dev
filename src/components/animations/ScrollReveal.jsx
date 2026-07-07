import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { cn } from '@/lib/utils'

gsap.registerPlugin(useGSAP)

export default function ScrollReveal({
  children,
  className,
  direction = 'up',
  delay = 0,
  duration = 1,
  start = 'top 85%',
}) {
  const ref = useRef(null)

  const fromVars = {
    up: { y: 80, opacity: 0 },
    down: { y: -80, opacity: 0 },
    left: { x: -80, opacity: 0 },
    right: { x: 80, opacity: 0 },
    scale: { scale: 0.85, opacity: 0 },
    clip: { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
  }

  useGSAP(
    () => {
      gsap.from(ref.current, {
        ...fromVars[direction],
        duration,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start,
          toggleActions: 'play none none reverse',
        },
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={cn('gpu', className)}>
      {children}
    </div>
  )
}

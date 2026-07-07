import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { cn } from '@/lib/utils'

gsap.registerPlugin(useGSAP)

export default function TextReveal({ text, className, delay = 0, as: Tag = 'h2' }) {
  const containerRef = useRef(null)
  const words = text.split(' ')

  useGSAP(
    () => {
      gsap.from('.reveal-word', {
        opacity: 0,
        y: 60,
        scale: 0.9,
        filter: 'blur(12px)',
        stagger: 0.08,
        duration: 1,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
    },
    { scope: containerRef },
  )

  return (
    <Tag ref={containerRef} className={cn('text-editorial', className)}>
      {words.map((word, i) => (
        <span key={i} className="reveal-word inline-block mr-[0.25em]">
          {word}
        </span>
      ))}
    </Tag>
  )
}

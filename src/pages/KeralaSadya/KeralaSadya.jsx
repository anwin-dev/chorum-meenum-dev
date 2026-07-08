import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHero from '@/components/common/PageHero'
import TextReveal from '@/components/animations/TextReveal'
import { SADYA_ITEMS } from '@/data/content'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function KeralaSadya() {
  const sectionRef = useRef(null)
  const leafRef = useRef(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=300%',
          pin: true,
          scrub: 1,
        },
      })

      tl.fromTo(leafRef.current, { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.15 })

      SADYA_ITEMS.forEach((item, i) => {
        tl.fromTo(
          `.sadya-item-${i}`,
          { opacity: 0, scale: 0, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.03 },
          0.15 + item.delay * 0.05,
        )
      })
    },
    { scope: sectionRef },
  )

  return (
    <>
      <PageHero
        label="Kerala Sadya"
        title="A Feast On Banana Leaf"
        description="Twenty-six dishes. One leaf. An experience that defines Kerala's culinary soul."
      />

      <section ref={sectionRef} className="relative h-screen overflow-hidden bg-[var(--color-background)]">
        <div className="flex h-full items-center justify-center">
          <div
            ref={leafRef}
            className="relative aspect-[3/4] w-[min(90vw,500px)] rounded-[50%] bg-gradient-to-br from-[var(--color-secondary)]/30 via-[var(--color-secondary)]/10 to-[var(--color-primary)]/15 opacity-0 shadow-[0_0_100px_rgba(44,227,20,0.2)]"
            style={{ borderRadius: '50% 50% 45% 55% / 55% 45% 55% 45%' }}
          >
            {SADYA_ITEMS.map((item, i) => (
              <div
                key={item.name}
                className={`sadya-item-${i} absolute opacity-0`}
                style={{
                  left: `${item.position.x}%`,
                  top: `${item.position.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className="group flex flex-col items-center">
                  <div className="h-3 w-3 rounded-full bg-[var(--color-accent)] golden-glow transition-transform group-hover:scale-150" />
                  <span className="mt-1 whitespace-nowrap text-[10px] font-medium uppercase tracking-wider text-[var(--color-cream)] opacity-0 transition-opacity group-hover:opacity-100">
                    {item.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-muted)]">
            Scroll to reveal each dish
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <TextReveal text="The Complete Sadya" className="text-center" />
          <div className="mt-16 flex flex-wrap justify-center gap-3">
            {SADYA_ITEMS.map((item) => (
              <span
                key={item.name}
                className="rounded-full border border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                {item.name}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

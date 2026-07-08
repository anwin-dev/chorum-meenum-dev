import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHero from '@/components/common/PageHero'
import TextReveal from '@/components/animations/TextReveal'
import LazyImage from '@/components/ui/LazyImage'
import { MOMENTS_ITEMS } from '@/data/gallery'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function BestMoments() {
  const gridRef = useRef(null)

  useGSAP(
    () => {
      gsap.from('.moment-card', {
        y: 60,
        opacity: 0,
        stagger: 0.06,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
    },
    { scope: gridRef },
  )

  return (
    <>
      <PageHero
        label="Best Moments"
        title="Stories Worth Sharing"
        description="Not testimonials — real moments. Families, travelers, and friends who became part of our story."
      />

      <section className="section-padding">
        <div className="container-custom">
          <TextReveal text="Every Smile Tells A Story" className="text-center mb-16" />
        </div>
      </section>

      <section ref={gridRef} className="pb-[var(--spacing-section)]">
        <div className="container-custom">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MOMENTS_ITEMS.map((item) => (
              <article
                key={item.id}
                className="moment-card group relative overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <LazyImage
                    src={item.src}
                    alt={item.caption}
                    className="transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)] via-[var(--color-background)]/20 to-transparent" />
                  <p className="absolute bottom-0 left-0 right-0 p-6 font-display text-lg font-medium translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {item.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

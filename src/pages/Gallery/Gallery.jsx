import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHero from '@/components/common/PageHero'
import LazyImage from '@/components/ui/LazyImage'
import { GALLERY_ITEMS } from '@/data/gallery'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Gallery() {
  const gridRef = useRef(null)

  useGSAP(
    () => {
      gsap.from('.gallery-item', {
        scale: 0.9,
        opacity: 0,
        stagger: 0.05,
        duration: 0.6,
        ease: 'power2.out',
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
        label="Gallery"
        title="Visual Feast"
        description="Moments captured from our kitchen, our tables, and the stories we serve every day."
      />

      <section ref={gridRef} className="section-padding">
        <div className="container-custom">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.id}
                className={`gallery-item group mb-4 break-inside-avoid overflow-hidden rounded-xl ${
                  item.span === 'large' ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="relative overflow-hidden rounded-xl">
                  <LazyImage
                    src={item.src}
                    alt={item.alt}
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[var(--color-accent)]/0 transition-colors duration-500 group-hover:bg-[var(--color-accent)]/10" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

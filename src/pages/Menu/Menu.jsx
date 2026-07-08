import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHero from '@/components/common/PageHero'
import TextReveal from '@/components/animations/TextReveal'
import LazyImage from '@/components/ui/LazyImage'
import { MENU_CATEGORIES } from '@/data/menu'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Menu() {
  const containerRef = useRef(null)

  useGSAP(
    () => {
      gsap.from('.menu-item', {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'power2.out',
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
    <>
      <PageHero
        label="Our Menu"
        title="Flavours of Kerala"
        description="Every dish crafted with fresh ingredients, traditional recipes, and pure coconut oil."
      />

      <div ref={containerRef} className="section-padding">
        <div className="container-custom space-y-24">
          {MENU_CATEGORIES.map((category) => (
            <section key={category.id}>
              <TextReveal text={category.title} className="text-editorial-sm mb-12" />
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item) => (
                  <article
                    key={item.name}
                    className="menu-item group overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-500 hover:border-[var(--color-accent)]/30 hover:golden-glow"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <LazyImage
                        src={item.image}
                        alt={item.name}
                        className="transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)]/80 via-transparent to-transparent" />
                      <span className="absolute bottom-4 right-4 font-display text-xl font-semibold text-[var(--color-accent)]">
                        {item.price}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-semibold">{item.name}</h3>
                      <p className="mt-2 text-sm text-[var(--color-muted)]">{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}

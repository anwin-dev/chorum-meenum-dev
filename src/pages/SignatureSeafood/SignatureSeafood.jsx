import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import PageHero from '@/components/common/PageHero'
import LazyImage from '@/components/ui/LazyImage'
import { SEAFOOD_ITEMS } from '@/data/seafood'

export default function SignatureSeafood() {
  const gridRef = useRef(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray('.seafood-card')
      cards.forEach((card) => {
        const img = card.querySelector('img')
        card.addEventListener('mouseenter', () => {
          gsap.to(img, { scale: 1.1, duration: 0.6, ease: 'power2.out' })
          gsap.to(card, { y: -8, duration: 0.4, ease: 'power2.out' })
        })
        card.addEventListener('mouseleave', () => {
          gsap.to(img, { scale: 1, duration: 0.6, ease: 'power2.out' })
          gsap.to(card, { y: 0, duration: 0.4, ease: 'power2.out' })
        })
      })
    },
    { scope: gridRef },
  )

  return (
    <>
      <PageHero
        label="Signature Seafood"
        title="From Sea To Plate"
        description="The Arabian Sea meets Kerala tradition. Every catch prepared with mastery and respect."
      />

      <section ref={gridRef} className="section-padding">
        <div className="container-custom space-y-20">
          {SEAFOOD_ITEMS.map((item, i) => (
            <article
              key={item.name}
              className={`seafood-card group grid items-center gap-12 lg:grid-cols-2 ${
                i % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <LazyImage src={item.image} alt={item.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)]/50 to-transparent" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-accent)]">
                  {item.subtitle}
                </p>
                <h2 className="mt-2 font-display text-4xl font-semibold md:text-5xl">{item.name}</h2>
                <p className="mt-4 text-[var(--color-muted)] leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

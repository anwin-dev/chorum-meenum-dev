import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHero from '@/components/common/PageHero'
import ScrollReveal from '@/components/animations/ScrollReveal'
import TextReveal from '@/components/animations/TextReveal'
import LazyImage from '@/components/ui/LazyImage'
import { STORY_TIMELINE } from '@/data/content'
import { getHeroFramePath } from '@/data/imageSequence'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function OurStory() {
  const timelineRef = useRef(null)

  useGSAP(
    () => {
      gsap.from('.timeline-item', {
        x: -60,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      })
    },
    { scope: timelineRef },
  )

  return (
    <>
      <PageHero
        label="Our Story"
        title="A Legacy of Flavour"
        description="From the heart of Chembikkal, Rajeev T. built Chorum Meenum on one promise — authentic Kerala food, served with honesty."
      />

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <ScrollReveal direction="clip">
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <LazyImage src={getHeroFramePath(30)} alt="Rajeev T. - Owner of Chorum Meenum" />
              </div>
            </ScrollReveal>
            <div>
              <TextReveal text="Meet Rajeev T." className="text-editorial-sm" />
              <ScrollReveal delay={0.2}>
                <p className="mt-6 text-lg leading-relaxed text-[var(--color-muted)]">
                  Owner and visionary behind Chorum Meenum. Rajeev believes that great food
                  starts with great ingredients and ends with the warmth of genuine hospitality.
                  His open kitchen philosophy invites you to witness the craft behind every meal.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section ref={timelineRef} className="section-padding bg-[var(--color-surface)]">
        <div className="container-custom">
          <TextReveal text="Our Journey" className="mb-16" />
          <div className="relative space-y-0">
            <div className="absolute left-4 top-0 hidden h-full w-[1px] bg-[var(--color-accent)]/20 md:left-1/2 md:block" />
            {STORY_TIMELINE.map((item, i) => (
              <div
                key={item.title}
                className={`timeline-item relative grid gap-8 pb-16 md:grid-cols-2 ${
                  i % 2 === 0 ? '' : 'md:[&>div:first-child]:order-2'
                }`}
              >
                <div className="md:px-8">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-accent)]">
                    {item.year}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-[var(--color-muted)]">{item.description}</p>
                </div>
                <div className="hidden md:flex md:items-center md:justify-center">
                  <div className="h-3 w-3 rounded-full bg-[var(--color-accent)] golden-glow" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <TextReveal text="Our Promise" className="text-center" />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'Open Kitchen',
              'Fresh Daily Catch',
              'No Artificial Colours',
              'No Artificial Flavours',
              '100% Coconut Oil',
              'Traditional Kerala Recipes',
            ].map((promise) => (
              <ScrollReveal key={promise}>
                <div className="rounded-xl border border-[var(--color-border)] p-6 text-center transition-colors hover:border-[var(--color-accent)]/40">
                  <p className="font-display text-lg font-medium">{promise}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

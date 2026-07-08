import CinematicHero from '@/components/hero/CinematicHero'
import ScrollReveal from '@/components/animations/ScrollReveal'
import TextReveal from '@/components/animations/TextReveal'
import MagneticButton from '@/components/animations/MagneticButton'
import LazyImage from '@/components/ui/LazyImage'
import { ROUTES, SITE } from '@/constants'
import { getHeroFramePath } from '@/data/imageSequence'
import { WHY_CHOOSE } from '@/data/content'

export default function Home() {
  return (
    <>
      <CinematicHero />

      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(234,219,33,0.05)_0%,transparent_70%)]" />
        <div className="container-custom relative">
          <ScrollReveal>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--color-accent)]">
              Welcome
            </p>
          </ScrollReveal>
          <TextReveal
            text="Where Every Meal Tells A Story"
            className="mt-4 max-w-5xl"
          />
          <ScrollReveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
              {SITE.description}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding border-t border-[var(--color-border)]">
        <div className="container-custom">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <ScrollReveal direction="clip">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <LazyImage
                  src={getHeroFramePath(80)}
                  alt="Fresh Kerala seafood preparation"
                  className="scale-105 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)]/60 to-transparent" />
              </div>
            </ScrollReveal>
            <div>
              <TextReveal text="Fresh From The Coast" className="text-editorial-sm" />
              <ScrollReveal delay={0.2}>
                <p className="mt-6 text-[var(--color-muted)] leading-relaxed">
                  Every morning, the finest catch arrives at our kitchen in Chembikkal.
                  From the Arabian Sea to your banana leaf — no frozen stock, no shortcuts,
                  only the authentic taste of Kerala.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <MagneticButton to={ROUTES.SIGNATURE_SEAFOOD} variant="ghost" className="mt-8 !px-0">
                  Discover Our Seafood &rarr;
                </MagneticButton>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[var(--color-surface)]">
        <div className="container-custom">
          <TextReveal text="The Sadya Experience" className="text-center" />
          <ScrollReveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-2xl text-center text-[var(--color-muted)]">
              Twenty-six dishes on a single banana leaf. A feast that celebrates Kerala&apos;s
              culinary heritage in its purest form.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="relative mx-auto mt-16 aspect-[16/9] max-w-4xl overflow-hidden rounded-2xl">
              <LazyImage src={getHeroFramePath(160)} alt="Kerala Sadya feast" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)] via-transparent to-transparent" />
            </div>
          </ScrollReveal>
          <div className="mt-12 flex justify-center">
            <MagneticButton to={ROUTES.KERALA_SADYA} variant="primary">
              Experience Sadya
            </MagneticButton>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <TextReveal text="Why Chorum Meenum" />
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.slice(0, 4).map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 transition-all duration-500 hover:border-[var(--color-accent)]/30 hover:golden-glow">
                  <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm text-[var(--color-muted)]">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <MagneticButton to={ROUTES.WHY_CHOOSE_US} variant="outline">
              Learn More
            </MagneticButton>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="container-custom text-center">
          <TextReveal text="Visit Us In Chembikkal" className="mx-auto" />
          <ScrollReveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-[var(--color-muted)]">
              {SITE.address.full}
            </p>
          </ScrollReveal>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <MagneticButton to={ROUTES.VISIT_US} variant="primary">
              Get Directions
            </MagneticButton>
            <MagneticButton to={ROUTES.CONTACT} variant="outline">
               a Table
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  )
}

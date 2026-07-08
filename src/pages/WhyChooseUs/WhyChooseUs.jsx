import PageHero from '@/components/common/PageHero'
import ScrollReveal from '@/components/animations/ScrollReveal'
import TextReveal from '@/components/animations/TextReveal'
import { WHY_CHOOSE } from '@/data/content'

export default function WhyChooseUs() {
  return (
    <>
      <PageHero
        label="Why Choose Us"
        title="The Chorum Meenum Difference"
        description="Eight reasons why families, travelers, and food lovers keep coming back."
      />

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid gap-6 md:grid-cols-2">
            {WHY_CHOOSE.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.05} direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className="group flex gap-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 transition-all duration-500 hover:border-[var(--color-accent)]/30 hover:golden-glow">
                  <span className="font-display text-3xl font-bold text-[var(--color-primary)]/30 transition-colors group-hover:text-[var(--color-primary)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm text-[var(--color-muted)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="container-custom text-center">
          <TextReveal text="Taste The Difference" className="mx-auto" />
          <ScrollReveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-[var(--color-muted)]">
              No compromises. No shortcuts. Just authentic Kerala food the way it was meant to be.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}

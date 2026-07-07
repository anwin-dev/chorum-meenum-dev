import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHero from '@/components/common/PageHero'
import ScrollReveal from '@/components/animations/ScrollReveal'
import TextReveal from '@/components/animations/TextReveal'
import MagneticButton from '@/components/animations/MagneticButton'
import { SITE } from '@/constants'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const LOCATION_INFO = [
  { label: 'Railway Station', value: '5 min from Kuttippuram Railway Station' },
  { label: 'Highway Access', value: 'Easy access via NH 66' },
  { label: 'Parking', value: 'Ample parking available' },
  { label: 'Weekdays', value: SITE.hours.weekdays },
  { label: 'Weekends', value: SITE.hours.weekend },
]

export default function VisitUs() {
  const mapRef = useRef(null)

  useGSAP(
    () => {
      gsap.from('.location-card', {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: mapRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
    },
    { scope: mapRef },
  )

  return (
    <>
      <PageHero
        label="Visit Us"
        title="Find Us In Chembikkal"
        description="Conveniently located in the heart of Manjadi, Kuttippuram — where tradition meets accessibility."
      />

      <section ref={mapRef} className="section-padding">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2">
            <ScrollReveal direction="clip">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                <iframe
                  title="Chorum Meenum Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3923.5!2d76.1!3d10.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDUxJzAwLjAiTiA3NsKwMDYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                  className="h-full w-full border-0 grayscale opacity-80 transition-all duration-500 hover:grayscale-0 hover:opacity-100"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </ScrollReveal>

            <div>
              <TextReveal text="Getting Here" className="text-editorial-sm" />
              <div className="mt-8 space-y-4">
                {LOCATION_INFO.map((info) => (
                  <div
                    key={info.label}
                    className="location-card rounded-xl border border-[var(--color-border)] p-5 transition-colors hover:border-[var(--color-accent)]/30"
                  >
                    <p className="text-xs font-medium uppercase tracking-[0.15em] text-[var(--color-accent)]">
                      {info.label}
                    </p>
                    <p className="mt-1 text-[var(--color-foreground)]">{info.value}</p>
                  </div>
                ))}
              </div>

              <ScrollReveal delay={0.3}>
                <div className="mt-8">
                  <p className="text-sm text-[var(--color-muted)]">{SITE.address.full}</p>
                  <MagneticButton
                    href="https://maps.google.com/?q=Chembikkal+Manjadi+Kuttippuram+Malappuram"
                    variant="primary"
                    className="mt-6"
                  >
                    Open in Google Maps
                  </MagneticButton>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

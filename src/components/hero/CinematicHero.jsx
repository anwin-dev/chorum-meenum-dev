import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroVideo from '@/components/hero/HeroVideo'
import { usePreloadHeroVideo } from '@/hooks/usePreloadHeroVideo'
import HeroEffects from '@/components/hero/HeroEffects'
import HeroSpotlight from '@/components/hero/HeroSpotlight'
import MagneticButton from '@/components/animations/MagneticButton'
import { buildHeroTimeline, BRAND_WORDS, TAGLINES } from '@/components/hero/heroTimeline'
import { HERO_DESCRIPTION } from '@/data/heroVideos'
import { ROUTES } from '@/constants'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function CinematicHero() {
  const sectionRef = useRef(null)
  const videoLayerRef = useRef(null)
  const logoRef = useRef(null)
  const descriptionRef = useRef(null)
  const goldenLayerRef = useRef(null)
  const ctaWrapRef = useRef(null)
  const scrollHintRef = useRef(null)
  const brandWordRefs = useRef([])
  const taglineRefs = useRef([])

  usePreloadHeroVideo()

  // Subtle parallax on scroll — no pin, no heavy scrub
  useGSAP(
    () => {
      if (!videoLayerRef.current || !sectionRef.current) return

      gsap.to(videoLayerRef.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      })
    },
    { scope: sectionRef },
  )

  // Typography intro timeline
  useGSAP(
    () => {
      const tl = buildHeroTimeline({
        logo: logoRef.current,
        brandWords: brandWordRefs.current,
        taglines: taglineRefs.current,
        description: descriptionRef.current,
        goldenLayer: goldenLayerRef.current,
        ctaWrap: ctaWrapRef.current,
        scrollHint: scrollHintRef.current,
      })
      tl.play()
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden"
      style={{ background: 'var(--color-background)' }}
      aria-label="Chorum Meenum — Premium Kerala dining"
    >
      {/* Layer 1 — Cinematic video */}
      <div ref={videoLayerRef} className="absolute inset-0 z-0 will-change-transform">
        <HeroVideo />
      </div>

      {/* Layer 2 — Dark overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(180deg, var(--overlay-medium) 0%, var(--overlay-light) 45%, var(--overlay-dark) 100%)',
        }}
      />

      {/* Layer 3 — Brand yellow + green ambience */}
      <div
        ref={goldenLayerRef}
        className="pointer-events-none absolute inset-0 z-[2] opacity-40"
        style={{
          background: `
            radial-gradient(ellipse at 50% 20%, rgba(234,219,33,0.18) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(44,227,20,0.12) 0%, transparent 45%)
          `,
        }}
      />

      {/* Layer 4–5 — Particles, fog, steam */}
      <HeroEffects />

      {/* Soft vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 35%, var(--overlay-dark) 100%)',
        }}
      />

      {/* Mouse spotlight */}
      <HeroSpotlight className="z-[6]" />

      {/* Layer 6 — Typography */}
      <div className="pointer-events-none absolute inset-0 z-[20] flex items-center justify-center px-6 pb-24 pt-20">
        <div className="container-custom text-center">
          <div
            ref={logoRef}
            className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-primary)]/30 opacity-0 md:mb-8 md:h-14 md:w-14"
            style={{ boxShadow: '0 0 32px var(--glow-primary)' }}
          >
            <span className="font-display text-base font-semibold tracking-widest text-[var(--color-primary)] md:text-lg">
              CM
            </span>
          </div>

          <h1 className="font-malayalam text-[clamp(2.5rem,9vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.02em]">
            {BRAND_WORDS.map(({ text, color }, i) => (
              <span
                key={text}
                ref={(el) => {
                  brandWordRefs.current[i] = el
                }}
                className="mr-[0.28em] inline-block opacity-0 will-change-transform"
                style={{ color }}
              >
                {text}
              </span>
            ))}
          </h1>

          <div className="mx-auto mt-6 max-w-xl space-y-1.5 md:mt-8">
            {TAGLINES.map((line, i) => (
              <p
                key={line}
                ref={(el) => {
                  taglineRefs.current[i] = el
                }}
                className="text-sm font-medium tracking-[0.12em] text-[var(--color-cream)] opacity-0 md:text-base"
              >
                {line}
              </p>
            ))}
          </div>

          <p
            ref={descriptionRef}
            className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)] opacity-0 md:mt-8 md:text-base"
          >
            {HERO_DESCRIPTION}
          </p>

          {/* Layer 7 — CTAs */}
          <div
            ref={ctaWrapRef}
            className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-4 opacity-0 md:mt-12"
          >
            <MagneticButton
              to={ROUTES.CONTACT}
              variant="primary"
              className="hero-btn-sweep hero-btn-ripple golden-glow"
            >
              Reserve Table
            </MagneticButton>
            <MagneticButton to={ROUTES.MENU} variant="outline" className="hero-btn-sweep hero-btn-ripple">
              Explore Menu
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        ref={scrollHintRef}
        className="pointer-events-none absolute bottom-8 left-1/2 z-[25] flex -translate-x-1/2 flex-col items-center gap-2 opacity-0"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-[var(--color-muted)]">
          Scroll
        </span>
        <div className="relative h-9 w-px overflow-hidden bg-white/10">
          <div className="absolute inset-x-0 top-0 h-1/2 animate-scroll-line bg-[var(--color-primary)]" />
        </div>
      </div>

      {/* Transition into next section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-36"
        style={{
          background: 'linear-gradient(to top, var(--color-background) 0%, transparent 100%)',
        }}
      />
    </section>
  )
}

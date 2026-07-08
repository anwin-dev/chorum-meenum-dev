import gsap from 'gsap'
import { BRAND_PARTS } from '@/data/brandLogo'

export const BRAND_WORDS = BRAND_PARTS

export const TAGLINES = [
  'Authentic Kerala Meals.',
  'Fresh Daily Catch.',
  'Cooked With Tradition.',
]

/**
 * Autoplay typography timeline — video carries the cinematic weight.
 * No ScrollTrigger. No image sequence.
 */
export function buildHeroTimeline(refs) {
  const { logo, brandWords, taglines, description, goldenLayer, ctaWrap, scrollHint } = refs

  const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, paused: true })

  // Logo
  tl.fromTo(logo, { opacity: 0, y: 16, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 1 }, 0.2)

  // Restaurant name — word by word with letter-spacing settle
  if (brandWords?.length) {
    tl.fromTo(
      brandWords,
      { opacity: 0, y: 56, scale: 0.92, letterSpacing: '0.12em', filter: 'blur(12px)' },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        letterSpacing: '0.02em',
        filter: 'blur(0px)',
        stagger: 0.2,
        duration: 1.1,
        ease: 'expo.out',
      },
      0.8,
    )
  }

  // Taglines
  if (taglines?.length) {
    tl.fromTo(
      taglines,
      { opacity: 0, y: 32, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', stagger: 0.15, duration: 0.9 },
      1.8,
    )
  }

  // Description
  if (description) {
    tl.fromTo(
      description,
      { opacity: 0, y: 24, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out' },
      2.6,
    )
  }

  // Golden layer intensifies
  if (goldenLayer) {
    tl.fromTo(goldenLayer, { opacity: 0.4 }, { opacity: 1, duration: 1.6, ease: 'power2.inOut' }, 1.2)
  }

  // CTAs
  if (ctaWrap) {
    tl.fromTo(
      ctaWrap,
      { opacity: 0, y: 28, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'expo.out' },
      3.4,
    )
  }

  // Scroll hint
  if (scrollHint) {
    tl.fromTo(scrollHint, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8 }, 4.2)
  }

  return tl
}

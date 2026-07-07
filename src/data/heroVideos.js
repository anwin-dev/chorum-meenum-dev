/**
 * Hero background video sources.
 * Place the highest-quality file in public/videos/.
 * The first existing path in HERO_VIDEO_SOURCES is used.
 */
export const HERO_VIDEO_SOURCES = [
  { src: '/videos/hero.mp4', type: 'video/mp4' },
  { src: '/videos/hero.mp4.mp4', type: 'video/mp4' },
  { src: '/videos/hero.webm', type: 'video/webm' },
]

/** Primary source — update filename here if you rename the file */
export const HERO_VIDEO_PRIMARY = '/videos/hero.mp4.mp4'

export const HERO_DESCRIPTION =
  'Experience traditional Kerala cuisine prepared with fresh daily catch, authentic recipes, and served on a classic banana leaf in a warm, welcoming atmosphere.'

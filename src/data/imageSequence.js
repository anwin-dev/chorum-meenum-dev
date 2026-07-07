export const HERO_FRAME_COUNT = 240
export const HERO_FRAME_PREFIX = '/images/ezgif-frame-'

export function getHeroFramePath(index) {
  const frame = Math.max(0, Math.min(HERO_FRAME_COUNT - 1, index))
  return `${HERO_FRAME_PREFIX}${String(frame + 1).padStart(3, '0')}.jpg`
}

export function getSampleFrames(start, end, step = 8) {
  const frames = []
  for (let i = start; i <= end; i += step) {
    frames.push(getHeroFramePath(i))
  }
  return frames
}

export const GALLERY_FRAMES = getSampleFrames(0, 239, 6)
export const MENU_FRAMES = getSampleFrames(20, 200, 15)
export const SEAFOOD_FRAMES = getSampleFrames(40, 180, 12)
export const MOMENTS_FRAMES = getSampleFrames(10, 230, 5)

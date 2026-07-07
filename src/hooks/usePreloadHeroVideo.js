import { useEffect } from 'react'
import { HERO_VIDEO_PRIMARY } from '@/data/heroVideos'

export function usePreloadHeroVideo() {
  useEffect(() => {
    const link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'video'
    link.href = HERO_VIDEO_PRIMARY
    link.type = 'video/mp4'
    document.head.appendChild(link)
    return () => link.remove()
  }, [])
}

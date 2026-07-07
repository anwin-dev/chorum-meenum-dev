import { useRef, useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { HERO_VIDEO_PRIMARY, HERO_VIDEO_SOURCES } from '@/data/heroVideos'

export default function HeroVideo({ className }) {
  const videoRef = useRef(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const play = async () => {
      try {
        await video.play()
      } catch {
        // Autoplay may be blocked until interaction — video still visible
      }
    }

    const onReady = () => {
      setIsReady(true)
      play()
    }

    if (video.readyState >= 2) onReady()
    else video.addEventListener('loadeddata', onReady, { once: true })

    return () => video.removeEventListener('loadeddata', onReady)
  }, [])

  return (
    <div className={cn('absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      <video
        ref={videoRef}
        src={HERO_VIDEO_PRIMARY}
        className={cn(
          'hero-video gpu absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000',
          isReady ? 'opacity-100' : 'opacity-0',
        )}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        {HERO_VIDEO_SOURCES.map(({ src, type }) => (
          <source key={src} src={src} type={type} />
        ))}
      </video>

      {/* Fallback src attribute */}
      {!isReady && (
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(165deg, #0f0c09 0%, #1a1410 50%, #080604 100%)',
          }}
        />
      )}
    </div>
  )
}

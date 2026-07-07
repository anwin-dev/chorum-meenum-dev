import { useRef } from 'react'
import { cn } from '@/lib/utils'

export default function LazyImage({ src, alt, className, ...props }) {
  const imgRef = useRef(null)

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={cn('h-full w-full object-cover transition-transform duration-700', className)}
      {...props}
    />
  )
}

import { cn } from '@/lib/utils'

export default function SteamEffect({ className, intensity = 3 }) {
  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {Array.from({ length: intensity }).map((_, i) => (
        <div
          key={i}
          className="absolute bottom-0 animate-steam rounded-full bg-gradient-to-t from-white/10 to-transparent blur-xl"
          style={{
            left: `${20 + i * 25}%`,
            width: `${60 + i * 20}px`,
            height: `${120 + i * 40}px`,
            animationDelay: `${i * 1.2}s`,
            animationDuration: `${4 + i}s`,
          }}
        />
      ))}
    </div>
  )
}

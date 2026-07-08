import { cn } from '@/lib/utils'

const SPICES = [
  { x: '10%', y: '20%', size: 4, delay: 0 },
  { x: '85%', y: '15%', size: 3, delay: 1 },
  { x: '70%', y: '60%', size: 5, delay: 2 },
  { x: '25%', y: '75%', size: 3, delay: 0.5 },
  { x: '50%', y: '40%', size: 4, delay: 1.5 },
  { x: '90%', y: '80%', size: 3, delay: 3 },
  { x: '15%', y: '50%', size: 4, delay: 2.5 },
  { x: '60%', y: '25%', size: 3, delay: 4 },
]

export default function FloatingSpices({ className }) {
  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {SPICES.map((spice, i) => (
        <span
          key={i}
          className="absolute rounded-full opacity-20 animate-float"
          style={{
            left: spice.x,
            top: spice.y,
            width: spice.size,
            height: spice.size,
            background: i % 2 === 0 ? 'var(--color-primary)' : 'var(--color-secondary)',
            animationDelay: `${spice.delay}s`,
            animationDuration: `${4 + i * 0.5}s`,
          }}
        />
      ))}
    </div>
  )
}

import { cn } from '@/lib/utils'

export default function PageHero({ label, title, description, className }) {
  return (
    <section
      className={cn(
        'relative flex min-h-[60vh] items-end overflow-hidden border-b border-[var(--color-border)] pb-16 pt-32',
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(214,167,78,0.08)_0%,transparent_60%)]" />
      <div className="container-custom relative">
        {label && (
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-[var(--color-accent)]">
            {label}
          </p>
        )}
        <h1 className="text-editorial text-balance max-w-4xl">{title}</h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lg text-[var(--color-muted)]">{description}</p>
        )}
      </div>
    </section>
  )
}

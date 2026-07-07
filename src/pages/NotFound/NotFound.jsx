import MagneticButton from '@/components/animations/MagneticButton'
import { ROUTES } from '@/constants'

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center section-padding">
      <p className="text-xs font-medium uppercase tracking-[0.4em] text-[var(--color-accent)]">404</p>
      <h1 className="text-editorial mt-4 text-center">Lost In The Kitchen</h1>
      <p className="mt-6 max-w-md text-center text-[var(--color-muted)]">
        This page doesn&apos;t exist. But our table is always set for you.
      </p>
      <MagneticButton to={ROUTES.HOME} variant="primary" className="mt-10">
        Back to Home
      </MagneticButton>
    </section>
  )
}

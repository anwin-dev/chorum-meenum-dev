import { Link } from 'react-router-dom'
import { FOOTER_LINKS } from '@/data/navigation'
import { SITE, ROUTES } from '@/constants'
import MagneticButton from '@/components/animations/MagneticButton'
import BrandLogo from '@/components/common/BrandLogo'

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(234,219,33,0.05)_0%,transparent_60%)]" />

      <div className="container-custom relative section-padding">
        <div className="grid gap-16 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <BrandLogo as="p" className="text-2xl font-semibold" />
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{SITE.tagline}</p>
            <p className="mt-4 text-sm text-[var(--color-cream)]/70">{SITE.address.full}</p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Explore
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {FOOTER_LINKS.explore.map(({ label, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="focus-ring text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-foreground)]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Discover
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {FOOTER_LINKS.discover.map(({ label, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="focus-ring text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-foreground)]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Visit
            </p>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-[var(--color-muted)]">
              <li>{SITE.hours.weekdays}</li>
              <li>
                <a href={`tel:${SITE.phone}`} className="hover:text-[var(--color-accent)]">
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-[var(--color-accent)]">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-[var(--color-border)] pt-8 md:flex-row">
          <p className="text-xs text-[var(--color-muted)]">
            &copy; {SITE.year} {SITE.name}. All rights reserved.
          </p>
          <MagneticButton to={ROUTES.CONTACT} variant="ghost" className="!px-0 !py-0 !tracking-normal !normal-case">
            Make a Reservation &rarr;
          </MagneticButton>
        </div>
      </div>
    </footer>
  )
}

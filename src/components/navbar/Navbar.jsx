import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import { NAV_LINKS } from '@/data/navigation'
import { SITE } from '@/constants'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-[100] transition-all duration-500',
        scrolled || !isHome
          ? 'border-b border-[var(--color-border)]/50 bg-[var(--color-background)]/90 backdrop-blur-xl'
          : 'bg-transparent',
      )}
    >
      <nav className="container-custom flex h-[var(--header-height)] items-center justify-between">
        <Link to="/" className="focus-ring group">
          <span className="font-display text-xl font-semibold tracking-tight md:text-2xl">
            {SITE.name}
          </span>
          <span className="mt-0.5 block text-[10px] uppercase tracking-[0.25em] text-[var(--color-accent)] opacity-0 transition-opacity group-hover:opacity-100">
            Kerala
          </span>
        </Link>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {NAV_LINKS.map(({ label, path }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  cn(
                    'focus-ring relative text-xs font-medium uppercase tracking-[0.12em] transition-colors duration-300',
                    isActive
                      ? 'text-[var(--color-accent)]'
                      : 'text-[var(--color-muted)] hover:text-[var(--color-foreground)]',
                  )
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link
          to="/contact"
          className="focus-ring hidden rounded-full border border-[var(--color-accent)]/30 px-5 py-2 text-xs font-medium uppercase tracking-[0.15em] text-[var(--color-accent)] transition-all hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 lg:inline-flex"
        >
          Reserve
        </Link>

        <button
          type="button"
          className="focus-ring inline-flex items-center justify-center p-2 text-[var(--color-foreground)] lg:hidden"
          onClick={() => setIsOpen((p) => !p)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[var(--color-border)]/50 bg-[var(--color-background)]/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="container-custom flex flex-col gap-1 py-6">
              {NAV_LINKS.map(({ label, path }) => (
                <li key={path}>
                  <NavLink
                    to={path}
                    end={path === '/'}
                    className={({ isActive }) =>
                      cn(
                        'focus-ring block rounded-lg px-4 py-3 text-sm font-medium uppercase tracking-wider transition-colors',
                        isActive
                          ? 'bg-[var(--color-accent)]/10 text-[var(--color-accent)]'
                          : 'text-[var(--color-muted)] hover:text-[var(--color-foreground)]',
                      )
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

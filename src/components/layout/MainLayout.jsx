import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '@/components/navbar/Navbar'
import Footer from '@/components/footer/Footer'
import MouseSpotlight from '@/components/animations/MouseSpotlight'
import { cn } from '@/lib/utils'

export default function MainLayout() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className="flex min-h-screen flex-col">
      <MouseSpotlight />
      <Navbar />
      <main className={cn('flex-1', !isHome && 'pt-[var(--header-height)]')}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

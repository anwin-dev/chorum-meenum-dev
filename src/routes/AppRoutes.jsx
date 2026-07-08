import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from '@/components/layout/MainLayout'

const Home = lazy(() => import('@/pages/Home/Home'))
const OurStory = lazy(() => import('@/pages/OurStory/OurStory'))
const Menu = lazy(() => import('@/pages/Menu/Menu'))
const SignatureSeafood = lazy(() => import('@/pages/SignatureSeafood/SignatureSeafood'))
const KeralaSadya = lazy(() => import('@/pages/KeralaSadya/KeralaSadya'))
const Gallery = lazy(() => import('@/pages/Gallery/Gallery'))
const BestMoments = lazy(() => import('@/pages/BestMoments/BestMoments'))
const WhyChooseUs = lazy(() => import('@/pages/WhyChooseUs/WhyChooseUs'))
const VisitUs = lazy(() => import('@/pages/VisitUs/VisitUs'))
const Contact = lazy(() => import('@/pages/Contact/Contact'))
const NotFound = lazy(() => import('@/pages/NotFound/NotFound'))

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--color-background)]">
      <div className="text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-primary)]" />
        <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">Loading</p>
      </div>
    </div>
  )
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="our-story" element={<OurStory />} />
          <Route path="menu" element={<Menu />} />
          <Route path="signature-seafood" element={<SignatureSeafood />} />
          <Route path="kerala-sadya" element={<KeralaSadya />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="best-moments" element={<BestMoments />} />
          <Route path="why-choose-us" element={<WhyChooseUs />} />
          <Route path="visit-us" element={<VisitUs />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

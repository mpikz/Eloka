import { lazy, Suspense, useLayoutEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { TransisiHalaman } from '@/components/TransisiHalaman'
import { Skeleton } from '@/components/ui/skeleton'
import { Toaster } from '@/components/ui/sonner'
import Beranda from '@/pages/Beranda'
import Detail from '@/pages/Detail'
import Kredit from '@/pages/Kredit'
import Favorit from '@/pages/Favorit'
import Jelajahi from '@/pages/Jelajahi'
import NotFound from '@/pages/NotFound'

const Peta = lazy(() => import('@/pages/Peta'))

function Rute() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Suspense fallback={<Skeleton className="m-10 h-96" />}>
      <TransisiHalaman key={pathname}>
        <Routes>
          <Route path="/" element={<Beranda />} />
          <Route path="/jelajahi" element={<Jelajahi />} />
          <Route path="/tempat/:id" element={<Detail />} />
          <Route path="/peta" element={<Peta />} />
          <Route path="/favorit" element={<Favorit />} />
          <Route path="/kredit" element={<Kredit />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </TransisiHalaman>
    </Suspense>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <a href="#konten" className="sr-only z-50 rounded-lg bg-primary px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Lompat ke konten
      </a>
      <Navbar />
      <main id="konten" className="min-h-[60svh]">
        <Rute />
      </main>
      <Footer />
      <Toaster position="bottom-right" />
    </BrowserRouter>
  )
}

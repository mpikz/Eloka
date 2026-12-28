import { Link, useLocation, useNavigate } from 'react-router-dom'
import GooeyNav from '@/components/GooeyNav'
import StaggeredMenu from '@/components/StaggeredMenu'
import { SearchCommand } from '@/components/SearchCommand'
import { NAMA_WEB } from '@/lib/data'
import { cn } from '@/lib/utils'

const MENU = [
  ['/', 'Beranda'],
  ['/jelajahi', 'Jelajahi'],
  ['/peta', 'Peta'],
  ['/favorit', 'Favorit'],
] as const

export function Logo() {
  return (
    <Link to="/" className="flex min-h-11 shrink-0 items-center">
      <img src="/logo.webp?v=2" alt={NAMA_WEB} width={900} height={363} className="h-11 w-auto md:h-12" />
    </Link>
  )
}

export function Navbar() {
  const { pathname } = useLocation()
  const beranda = pathname === '/'
  const navigate = useNavigate()
  // halaman detail berada di bawah Jelajahi
  const aktif = Math.max(0, MENU.findIndex(([ke]) => ke === (pathname.startsWith('/tempat/') ? '/jelajahi' : pathname)))

  return (
    <header className={cn('inset-x-0 top-0 z-30', beranda ? 'absolute' : 'relative border-b')}>
      <nav aria-label="Utama" className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
        <Logo />
        <div className="hidden md:block">
          <GooeyNav
            items={MENU.map(([href, label]) => ({ href, label }))}
            activeIndex={aktif}
            onNavigate={navigate}
            theme="light"
            color="#b9c255"
            activeTextColor="#1f2a1c"
            colors={['#b9c255', '#5798d7']}
            spread={36}
          />
        </div>
        <div className="flex items-center gap-2">
          <SearchCommand />
          {/* ruang untuk tombol menu ponsel yang melayang */}
          <span aria-hidden className="w-24 md:hidden" />
        </div>
      </nav>
      <div className="md:hidden">
        <StaggeredMenu
          isFixed
          items={MENU.map(([link, label]) => ({ link, label, ariaLabel: label }))}
          activeLink={MENU[aktif][0]}
          onNavigate={navigate}
          displaySocials={false}
          colors={['#b9c255', '#5798d7']}
          accentColor="#2f6da8"
          menuButtonColor="#1f2a1c"
          openMenuButtonColor="#1f2a1c"
        />
      </div>
    </header>
  )
}

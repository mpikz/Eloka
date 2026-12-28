import { Link, useLocation } from 'react-router-dom'
import { LogoTerbang } from '@/components/LogoTerbang'

export function Footer() {
  const { pathname } = useLocation()
  return (
    <footer className="relative overflow-hidden">
      <LogoTerbang key={pathname} />
      {/* atribusi foto wajib tetap bisa dibuka */}
      <Link to="/kredit" className="absolute right-4 bottom-2 flex min-h-11 items-center text-sm text-white underline md:right-10 md:bottom-3">
        Kredit foto
      </Link>
    </footer>
  )
}

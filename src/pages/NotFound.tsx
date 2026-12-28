import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useMeta } from '@/hooks/use-meta'

export default function NotFound() {
  useMeta('Halaman tidak ditemukan', 'Halaman yang Anda cari tidak ada.')
  return (
    <div className="flex min-h-[60svh] flex-col items-center justify-center gap-4 px-5 text-center">
      <p className="text-7xl font-bold">404</p>
      <h1 className="text-xl">Halaman ini tidak ada di peta kami.</h1>
      <Button asChild className="h-11 px-5 hover:bg-primary-hover">
        <Link to="/">Kembali ke Beranda</Link>
      </Button>
    </div>
  )
}

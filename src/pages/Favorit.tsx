import { lazy, Suspense } from 'react'
import { Bookmark, Compass, LayoutGrid, Route } from 'lucide-react'
import { Link } from 'react-router-dom'
import { JudulHalaman } from '@/components/JudulHalaman'
import { PlaceGrid } from '@/components/PlaceCard'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useFavorites } from '@/hooks/use-favorites'
import { useMeta } from '@/hooks/use-meta'
import { places, tempatPilihan, type Place } from '@/lib/data'
import { cn } from '@/lib/utils'

const RencanaPerjalanan = lazy(() => import('@/components/RencanaPerjalanan'))

const KIPAS = [
  '-rotate-12 -translate-x-16 group-hover:-rotate-[18deg] group-hover:-translate-x-24',
  'z-10 -translate-y-3 group-hover:-translate-y-6',
  'rotate-12 translate-x-16 group-hover:rotate-[18deg] group-hover:translate-x-24',
]

/** Tiga foto bertumpuk seperti kartu pos; merenggang saat disorot. */
function KartuPos({ daftar }: { daftar: Place[] }) {
  const foto = daftar.filter((p) => p.gambar.length > 0).slice(-3)
  const posisi = foto.length === 1 ? [KIPAS[1]] : foto.length === 2 ? [KIPAS[0], KIPAS[2]] : KIPAS
  return (
    <div aria-hidden className="group relative flex h-48 w-full max-w-xs animate-in items-center justify-center duration-700 fade-in zoom-in-90">
      {foto.map((p, i) => (
        <img key={p.id} src={p.gambar[0].src} alt="" className={cn('absolute h-40 w-28 rounded-lg border-4 border-card object-cover shadow-xl transition duration-500 ease-out', posisi[i])} />
      ))}
    </div>
  )
}

export default function Favorit() {
  useMeta('Favorit', 'Daftar tempat yang Anda simpan, tersimpan di browser ini.')
  const { ids } = useFavorites()
  const daftar = ids.flatMap((id) => places.find((p) => p.id === id) ?? [])
  const provinsi = new Set(daftar.map((p) => p.provinsi)).size
  const tombol = (
    <Button asChild className="h-12 gap-2 rounded-full px-6 text-base transition hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-md">
      <Link to="/jelajahi">
        <Compass aria-hidden /> {daftar.length ? 'Cari tempat lain' : 'Mulai jelajahi'}
      </Link>
    </Button>
  )

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-10 md:px-10">
      {daftar.length ? (
        <>
          <header className="mb-8 flex flex-col items-center gap-6 rounded-lg bg-card p-6 shadow-kartu md:flex-row md:justify-between md:px-10">
            <div className="text-center md:text-left">
              <JudulHalaman teks="Favorit" />
              <p className="mt-2 mb-5 text-muted-foreground" aria-live="polite">
                {daftar.length} tempat tersimpan di {provinsi} provinsi.
              </p>
              {tombol}
            </div>
            <KartuPos daftar={daftar} />
          </header>
          <Tabs defaultValue="daftar">
            <TabsList className="mb-4 !h-13 w-full rounded-full bg-card p-1 shadow-sm sm:w-fit">
              <TabsTrigger value="daftar" className="h-11 cursor-pointer gap-2 rounded-full px-5 data-active:!bg-primary">
                <LayoutGrid aria-hidden /> Daftar
              </TabsTrigger>
              <TabsTrigger value="rencana" className="h-11 cursor-pointer gap-2 rounded-full px-5 data-active:!bg-primary">
                <Route aria-hidden /> Rencana perjalanan
              </TabsTrigger>
            </TabsList>
            <TabsContent value="daftar">
              <PlaceGrid daftar={daftar} />
            </TabsContent>
            <TabsContent value="rencana">
              <Suspense fallback={<Skeleton className="h-[60svh] w-full" />}>
                <RencanaPerjalanan favorit={daftar.map((p) => p.id)} />
              </Suspense>
            </TabsContent>
          </Tabs>
        </>
      ) : (
        <>
          <JudulHalaman teks="Favorit" />
          <div className="mt-6 flex flex-col items-center gap-5 rounded-lg bg-card px-6 py-12 text-center shadow-kartu">
            <KartuPos daftar={tempatPilihan} />
            <h2 className="text-2xl font-semibold">Belum ada tempat tersimpan</h2>
            <p className="max-w-md text-muted-foreground">
              Tekan ikon <Bookmark className="inline size-4" aria-label="bookmark" /> pada tempat yang menarik untuk menyimpannya di sini.
            </p>
            {tombol}
          </div>
          <h2 className="mt-12 mb-5 text-2xl font-semibold">Coba simpan salah satu ini</h2>
          <PlaceGrid daftar={tempatPilihan.slice(0, 4)} beranimasi />
        </>
      )}
    </div>
  )
}

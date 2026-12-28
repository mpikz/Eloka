import { useState } from 'react'
import { ArrowUpRight, LocateFixed, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { Kategori } from '@/components/FilterBar'
import { JudulHalaman } from '@/components/JudulHalaman'
import PlaceMap from '@/components/PlaceMap'
import { PlaceImage } from '@/components/PlaceImage'
import { Button } from '@/components/ui/button'
import { useMeta } from '@/hooks/use-meta'
import { places } from '@/lib/data'
import { jarak, tulisKm, type Titik } from '@/lib/jarak'
import { cn } from '@/lib/utils'

export default function Peta() {
  useMeta('Peta tempat indah', 'Lihat persebaran tempat indah di Indonesia pada peta dan saring berdasarkan kategori.')
  const [kategori, setKategori] = useState('')
  const [pilih, setPilih] = useState('')
  const [saya, setSaya] = useState<Titik>()
  const [mencari, setMencari] = useState(false)
  const daftar = places.filter((p) => !kategori || p.kategori.includes(kategori))
  if (saya) daftar.sort((a, b) => jarak(saya, a.koordinat) - jarak(saya, b.koordinat))

  // lokasi hanya dipakai di browser untuk mengurutkan; tidak disimpan atau dikirim
  const terdekat = () => {
    if (saya) return setSaya(undefined)
    if (!navigator.geolocation) return void toast('Browser ini tidak mendukung lokasi')
    setMencari(true)
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setSaya({ lat: coords.latitude, lng: coords.longitude })
        setPilih('')
        setMencari(false)
      },
      (e) => {
        setMencari(false)
        toast(e.code === e.PERMISSION_DENIED ? 'Izin lokasi ditolak' : 'Lokasi Anda belum bisa ditemukan', { description: 'Daftar tetap bisa dipakai tanpa lokasi.' })
      },
      { timeout: 10000 },
    )
  }

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-8 md:px-10">
      <JudulHalaman teks="Peta" />
      <p className="mt-2 mb-5 text-muted-foreground">Pilih tempat di daftar, dan peta akan terbang ke lokasinya.</p>

      <Kategori
        nilai={kategori}
        onUbah={(k) => {
          setKategori(k)
          setPilih('')
        }}
      />

      <Button variant={saya ? 'default' : 'secondary'} className="mt-2 h-11 cursor-pointer gap-2 rounded-full px-5" aria-pressed={!!saya} disabled={mencari} onClick={terdekat}>
        <LocateFixed aria-hidden className={mencari ? 'motion-safe:animate-spin' : ''} /> {mencari ? 'Mencari lokasi...' : 'Terdekat dari saya'}
      </Button>

      <div className="mt-4 grid gap-4 lg:grid-cols-[340px_minmax(0,1fr)]">
        <section className="order-2 flex min-w-0 flex-col overflow-hidden rounded-lg bg-card shadow-kartu lg:order-1 lg:h-[70svh] lg:min-h-120" aria-label="Daftar tempat di peta">
          <div className="flex min-h-15 items-center justify-between gap-2 border-b px-4">
            <p className="font-semibold" aria-live="polite">{daftar.length} tempat di peta</p>
            {pilih && (
              <Button variant="ghost" className="h-11 gap-2" onClick={() => setPilih('')}>
                <RotateCcw aria-hidden /> Semua
              </Button>
            )}
          </div>
          <ul key={`${kategori}-${!!saya}`} className="max-h-96 flex-1 overflow-y-auto p-2 lg:max-h-none">
            {daftar.map((p, i) => (
              <li
                key={p.id}
                className={cn('flex animate-in items-center rounded-lg border-2 border-transparent transition fill-mode-both fade-in slide-in-from-left-6 hover:bg-background', p.id === pilih && 'border-primary bg-background')}
                style={{ animationDelay: `${Math.min(i, 10) * 50}ms` }}
              >
                <button type="button" aria-pressed={p.id === pilih} onClick={() => setPilih(p.id)} className="group flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg p-2 text-left">
                  <span className="size-16 shrink-0 overflow-hidden rounded-lg [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-115">
                    <PlaceImage place={p} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{p.nama}</span>
                    <span className="block text-sm text-muted-foreground">{p.provinsi}</span>
                    {saya && <span className="block text-sm font-medium">{tulisKm(jarak(saya, p.koordinat))}</span>}
                  </span>
                </button>
                <Link to={`/tempat/${p.id}`} aria-label={`Lihat detail ${p.nama}`} className="mr-1 flex size-11 shrink-0 items-center justify-center rounded-full transition hover:bg-primary">
                  <ArrowUpRight className="size-5" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="order-1 h-[55svh] min-h-80 animate-in overflow-hidden rounded-lg shadow-kartu duration-700 fade-in zoom-in-95 lg:order-2 lg:h-[70svh] lg:min-h-120">
          <PlaceMap daftar={daftar} pilih={pilih} onPilih={setPilih} saya={saya} />
        </div>
      </div>
    </div>
  )
}

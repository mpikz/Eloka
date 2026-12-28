import { JudulHalaman } from '@/components/JudulHalaman'
import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { FilterBar, type Filter } from '@/components/FilterBar'
import { PlaceGrid } from '@/components/PlaceCard'
import { Input } from '@/components/ui/input'
import { useMeta } from '@/hooks/use-meta'
import { cariTempat, places, tempatPilihan } from '@/lib/data'

export default function Jelajahi() {
  useMeta('Jelajahi tempat', 'Cari tempat indah di Indonesia berdasarkan nama, provinsi, wilayah, atau kategori.')
  const [params, setParams] = useSearchParams()
  const filter: Filter = {
    q: params.get('q') ?? '',
    wilayah: params.get('wilayah') ?? '',
    kategori: params.get('kategori') ?? '',
    urut: params.get('urut') === 'za' ? 'za' : 'az',
  }

  const ubah = (perubahan: Partial<Filter>) => {
    const baru = new URLSearchParams(params)
    for (const [k, v] of Object.entries(perubahan)) {
      if (v && !(k === 'urut' && v === 'az')) baru.set(k, v)
      else baru.delete(k)
    }
    setParams(baru, { replace: true })
  }

  const sampul = (
    places.find((p) => p.gambar.length > 0 && (!filter.wilayah || p.wilayah === filter.wilayah) && (!filter.kategori || p.kategori.includes(filter.kategori))) ?? tempatPilihan[0]
  ).gambar[0]

  const hasil = cariTempat(filter.q)
    .filter((p) => !filter.wilayah || p.wilayah === filter.wilayah)
    .filter((p) => !filter.kategori || p.kategori.includes(filter.kategori))
    .sort((a, b) => a.nama.localeCompare(b.nama, 'id') * (filter.urut === 'az' ? 1 : -1))

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-10 md:px-10">
      <header className="relative mb-6 overflow-hidden rounded-lg shadow-kartu">
        {/* foto sampul ikut berganti sesuai wilayah dan kategori yang dipilih */}
        <img key={sampul.src} src={sampul.src} alt="" className="absolute inset-0 size-full animate-in object-cover duration-700 fade-in zoom-in-105" />
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/55 to-black/30" />
        <div className="relative flex min-h-72 flex-col justify-end gap-5 p-5 text-white md:min-h-80 md:p-10">
          <div>
            <JudulHalaman teks="Jelajahi" />
            <p className="mt-2 md:text-lg">Temukan ide perjalanan berikutnya.</p>
          </div>
          <div role="search" className="group relative max-w-xl">
            <label htmlFor="cari" className="sr-only">Cari tempat</label>
            <Search className="pointer-events-none absolute top-1/2 left-5 z-10 size-5 -translate-y-1/2 text-foreground transition-transform duration-300 group-focus-within:scale-125" aria-hidden />
            <Input
              id="cari"
              type="search"
              value={filter.q}
              onChange={(e) => ubah({ q: e.target.value })}
              placeholder="Cari pantai, gunung, atau kota..."
              className="h-14 rounded-full border-0 bg-card pl-13 text-base text-foreground shadow-lg transition focus-visible:ring-4 focus-visible:ring-primary md:text-base"
            />
          </div>
        </div>
      </header>
      <FilterBar filter={filter} onUbah={ubah} onHapus={() => setParams({}, { replace: true })} />

      <p className="my-6 text-sm" aria-live="polite">{hasil.length} tempat ditemukan</p>
      <h2 className="sr-only">Hasil pencarian</h2>
      {hasil.length > 0 ? (
        <PlaceGrid daftar={hasil} />
      ) : (
        <>
          <p className="mb-10 max-w-lg rounded-lg bg-card p-6">
            Belum ada tempat yang cocok. Coba kata lain atau kurangi filter. Sementara itu, mungkin salah satu tempat di bawah ini menarik buat Anda.
          </p>
          <h2 className="mb-5 text-2xl font-semibold">Mungkin Anda suka</h2>
          <PlaceGrid daftar={tempatPilihan.slice(0, 4)} />
        </>
      )}
    </div>
  )
}

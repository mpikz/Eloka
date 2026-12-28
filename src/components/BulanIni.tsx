import { useState } from 'react'
import { PlaceGrid } from '@/components/PlaceCard'
import { Button } from '@/components/ui/button'
import { places } from '@/lib/data'
import { BULAN, cocokBulan } from '@/lib/musim'
import { cn } from '@/lib/utils'

export function BulanIni() {
  const sekarang = new Date().getMonth()
  const [bulan, setBulan] = useState(sekarang)
  const [semua, setSemua] = useState(false)
  // tempat yang punya foto didahulukan
  const daftar = places.filter((p) => cocokBulan(p.waktuTerbaik, bulan)).sort((a, b) => Number(!a.gambar.length) - Number(!b.gambar.length))

  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-16 md:px-10 md:pb-20" aria-labelledby="judul-bulan">
      <h2 id="judul-bulan" className="mb-2 text-3xl font-semibold md:text-4xl">
        Cocok dikunjungi {bulan === sekarang ? 'bulan ini' : `bulan ${BULAN[bulan]}`}
      </h2>
      <p className="mb-5 text-muted-foreground" aria-live="polite">
        {daftar.length} tempat sedang di waktu terbaiknya pada {BULAN[bulan]}. Cek cuaca terbaru sebelum berangkat.
      </p>

      <div role="group" aria-label="Pilih bulan" className="-mx-5 mb-4 flex gap-2 overflow-x-auto px-5 pt-1 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
        {BULAN.map((nama, i) => (
          <button
            key={nama}
            type="button"
            aria-pressed={bulan === i}
            aria-label={nama}
            onClick={() => {
              setBulan(i)
              setSemua(false)
            }}
            className={cn('h-11 min-w-16 shrink-0 cursor-pointer rounded-full px-4 text-sm font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-95', bulan === i ? 'bg-primary' : 'bg-card', i === sekarang && bulan !== i && 'ring-2 ring-primary')}
          >
            {nama.slice(0, 3)}
          </button>
        ))}
      </div>

      {daftar.length ? (
        <PlaceGrid daftar={semua ? daftar : daftar.slice(0, 4)} />
      ) : (
        <p className="rounded-lg bg-card p-6">Belum ada tempat yang tercatat untuk bulan ini. Coba bulan lain.</p>
      )}
      {daftar.length > 4 && (
        <div className="mt-6 text-center">
          <Button variant="secondary" className="h-11 rounded-full px-6" aria-expanded={semua} onClick={() => setSemua(!semua)}>
            {semua ? 'Tampilkan lebih sedikit' : `Tampilkan semua (${daftar.length})`}
          </Button>
        </div>
      )}
    </section>
  )
}

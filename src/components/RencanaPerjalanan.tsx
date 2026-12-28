import { useState } from 'react'
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import PetaRute from '@/components/PetaRute'
import { PlaceImage } from '@/components/PlaceImage'
import { Button } from '@/components/ui/button'
import { useRencana } from '@/hooks/use-rencana'
import { places } from '@/lib/data'
import { jarak, tulisKm } from '@/lib/jarak'
import { cn } from '@/lib/utils'

// semua cukup gelap untuk angka putih
const WARNA = ['#2f6da8', '#5d6b0f', '#b4531f', '#7b3fa0', '#0f766e', '#b0305c']

export default function RencanaPerjalanan({ favorit }: { favorit: string[] }) {
  const { hari, geser, pindah, tambahHari, hapusHari } = useRencana(favorit)
  const [tampil, setTampil] = useState(-1)

  const semua = hari.map((ids, h) => ({
    nomor: h + 1,
    warna: WARNA[h % WARNA.length],
    tempat: ids.flatMap((id) => places.find((p) => p.id === id) ?? []),
  }))
  const dipilih = semua[tampil]?.tempat.length ? tampil : -1
  const rute = semua.filter((r, h) => r.tempat.length && (dipilih < 0 || dipilih === h))
  const chip = 'h-11 cursor-pointer rounded-full px-4 text-sm font-medium shadow-sm transition active:scale-95'

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
      <div className="order-2 space-y-4 lg:order-1">
        {semua.map((r, h) => (
          <section key={h} aria-labelledby={`hari-${h}`} className="animate-in rounded-lg bg-card p-3 shadow-sm duration-500 fill-mode-both fade-in slide-in-from-left-4" style={{ animationDelay: `${Math.min(h, 6) * 80}ms` }}>
            <div className="mb-1 flex min-h-11 items-center gap-3">
              <span className="size-4 shrink-0 rounded-full" style={{ background: r.warna }} aria-hidden />
              <h2 id={`hari-${h}`} className="font-semibold">Hari {r.nomor}</h2>
              <span className="text-sm text-muted-foreground">
                {r.tempat.length > 1 && tulisKm(r.tempat.slice(1).reduce((t, p, i) => t + jarak(r.tempat[i].koordinat, p.koordinat), 0))}
              </span>
              {!r.tempat.length && semua.length > 1 && (
                <Button variant="ghost" size="icon" className="ml-auto size-11" aria-label={`Hapus hari ${r.nomor}`} onClick={() => hapusHari(h)}>
                  <Trash2 aria-hidden />
                </Button>
              )}
            </div>
            {!r.tempat.length && <p className="px-1 pb-2 text-sm text-muted-foreground">Belum ada tempat. Pindahkan dari hari lain.</p>}
            <ol>
              {r.tempat.map((p, i) => (
                <li key={p.id} className="flex items-center gap-2 py-2">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white" style={{ background: r.warna }}>{i + 1}</span>
                  <span className="size-14 shrink-0 overflow-hidden rounded-lg">
                    <PlaceImage place={p} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <Link to={`/tempat/${p.id}`} className="block text-sm font-semibold hover:underline">{p.nama}</Link>
                    <select
                      aria-label={`Hari untuk ${p.nama}`}
                      value={h}
                      onChange={(e) => pindah(h, i, Number(e.target.value))}
                      className="mt-1 h-8 cursor-pointer rounded-full border bg-background px-2 text-sm"
                    >
                      {semua.map((o, t) => (
                        <option key={t} value={t}>Hari {o.nomor}</option>
                      ))}
                    </select>
                  </span>
                  <Button variant="ghost" size="icon" className="size-10" aria-label={`Naikkan ${p.nama}`} disabled={h === 0 && i === 0} onClick={() => geser(h, i, -1)}>
                    <ArrowUp aria-hidden />
                  </Button>
                  <Button variant="ghost" size="icon" className="size-10" aria-label={`Turunkan ${p.nama}`} disabled={h === semua.length - 1 && i === r.tempat.length - 1} onClick={() => geser(h, i, 1)}>
                    <ArrowDown aria-hidden />
                  </Button>
                </li>
              ))}
            </ol>
          </section>
        ))}
        <Button variant="secondary" className="h-11 w-full gap-2 rounded-full" onClick={tambahHari}>
          <Plus aria-hidden /> Tambah hari
        </Button>
      </div>

      <div className="order-1 min-w-0 lg:sticky lg:top-4 lg:order-2 lg:self-start">
        <div role="group" aria-label="Tampilkan rute" className="mb-3 flex flex-wrap gap-2">
          {[-1, ...semua.flatMap((r, h) => (r.tempat.length ? [h] : []))].map((h) => (
            <button key={h} type="button" aria-pressed={dipilih === h} onClick={() => setTampil(h)} className={cn(chip, dipilih === h ? 'bg-primary' : 'bg-card hover:bg-accent')}>
              {h < 0 ? 'Semua hari' : `Hari ${h + 1}`}
            </button>
          ))}
        </div>
        <div className="h-[55svh] min-h-80 overflow-hidden rounded-lg shadow-kartu lg:h-[70svh]">
          <PetaRute rute={rute} />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">Garis dan jarak dihitung lurus antar titik, bukan rute jalan atau jadwal transportasi.</p>
      </div>
    </div>
  )
}

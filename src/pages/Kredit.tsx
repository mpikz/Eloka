import { useMeta } from '@/hooks/use-meta'
import { places } from '@/lib/data'

export default function Kredit() {
  useMeta('Kredit foto', 'Nama fotografer dan lisensi foto yang dipakai di situs ini.')
  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <h1 className="mb-2 text-3xl font-bold">Kredit foto</h1>
      <p className="mb-8 text-muted-foreground">Sebagian foto dipotong dan diubah ukurannya dari berkas asli.</p>
      {places.filter((p) => p.gambar.length > 0).map((p) => (
        <section key={p.id} className="mb-5">
          <h2 className="font-semibold">{p.nama}</h2>
          <ul className="text-sm">
            {p.gambar.map((g) => (
              <li key={g.src}>
                <a href={g.sumber} target="_blank" rel="noreferrer" className="inline-block py-1 underline">{g.kredit}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

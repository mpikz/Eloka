import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedContent from '@/components/AnimatedContent'
import { BookmarkButton } from '@/components/BookmarkButton'
import { PlaceImage } from '@/components/PlaceImage'
import { Card } from '@/components/ui/card'
import { useKartuPindah } from '@/hooks/use-kartu-pindah'
import type { Place } from '@/lib/data'
import { catatAsal } from '@/lib/transisi'

export function PlaceCard({ place }: { place: Place }) {
  return (
    <Card className="group relative h-90 gap-0 rounded-lg border-0 p-0 shadow-kartu ring-0 transition duration-300 ease-out hover:shadow-2xl motion-safe:hover:-translate-y-2">
      <Link to={`/tempat/${place.id}`} onClick={(e) => catatAsal(place.id, e.currentTarget)} className="absolute inset-0 overflow-hidden rounded-lg [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-out motion-safe:group-hover:[&_img]:scale-110 motion-safe:focus-visible:[&_img]:scale-110">
        <PlaceImage place={place} />
        <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background via-background/90 to-transparent p-4 pt-16">
          {/* tombol panah muncul saat kartu disorot */}
          <span aria-hidden className="absolute right-4 bottom-4 flex size-10 translate-y-3 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" />
          </span>
          <span className="block pr-12 text-lg leading-snug font-semibold">{place.nama}</span>
          <span className="block text-sm text-muted-foreground">{place.provinsi}</span>
          <span className="mt-1 block pr-12 text-sm text-muted-foreground">{place.kategori.join(' · ')}</span>
        </span>
      </Link>
      <BookmarkButton place={place} className="absolute top-3 right-3" />
    </Card>
  )
}

export function PlaceGrid({ daftar, beranimasi }: { daftar: Place[]; beranimasi?: boolean }) {
  const ref = useRef<HTMLUListElement>(null)
  useKartuPindah(ref, daftar.map((p) => p.id).join())

  return (
    <ul ref={ref} className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {daftar.map((p, i) => (
        <li key={p.id} data-id={p.id}>
          {beranimasi ? (
            <AnimatedContent distance={48} scale={0.96} delay={(i % 4) * 0.1}>
              <PlaceCard place={p} />
            </AnimatedContent>
          ) : (
            <PlaceCard place={p} />
          )}
        </li>
      ))}
    </ul>
  )
}

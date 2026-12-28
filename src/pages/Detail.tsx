import { lazy, Suspense, useRef } from 'react'
import { CalendarDays, Check, Compass, ExternalLink, Lightbulb, MapPin, Route } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import AccordionGallery from '@/components/AccordionGallery'
import { Bagikan } from '@/components/Bagikan'
import { BookmarkButton } from '@/components/BookmarkButton'
import AnimatedContent from '@/components/AnimatedContent'
import { PlaceGrid } from '@/components/PlaceCard'
import { PlaceImage } from '@/components/PlaceImage'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useFotoMelebar } from '@/hooks/use-foto-melebar'
import { useMedia } from '@/hooks/use-media'
import { useMeta } from '@/hooks/use-meta'
import { places, tempatSerupa, type Place } from '@/lib/data'
import NotFound from '@/pages/NotFound'

const PlaceMap = lazy(() => import('@/components/PlaceMap'))

export default function Detail() {
  const { id } = useParams()
  const place = places.find((p) => p.id === id)
  return place ? <Isi key={place.id} place={place} /> : <NotFound />
}

function Galeri({ place }: { place: Place }) {
  const kecil = useMedia('(max-width: 520px)')
  const jumlah = place.gambar.length

  return (
    <section className="mt-12" aria-labelledby="galeri">
      <h2 id="galeri" className="mb-4 text-2xl font-semibold">Galeri</h2>
      <AccordionGallery
        key={String(kecil)}
        items={place.gambar.map((g, i) => ({ image: g.src, alt: g.alt, label: `Foto ${i + 1} ${place.nama}` }))}
        defaultIndex={0}
        orientation={kecil ? 'vertical' : 'horizontal'}
        height={kecil ? 280 : 440}
        // satu foto harus memenuhi panel
        expandRatio={jumlah === 1 ? 0.9 : 0.62}
        radius={8}
        tilt={0}
        grayscale={false}
        showLabels={false}
        accentColor="#b9c255"
        overlayColor="transparent"
      />
    </section>
  )
}

function Isi({ place }: { place: Place }) {
  useMeta(`${place.nama}, ${place.provinsi}`, place.deskripsi)
  const foto = useRef<HTMLDivElement>(null)
  useFotoMelebar(foto, place.id, place.gambar[0]?.src)

  const serupa = tempatSerupa(place)
  const peta = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.nama}, ${place.provinsi}`)}`
  const info = [
    { Ikon: CalendarDays, label: 'Waktu terbaik', nilai: place.waktuTerbaik },
    { Ikon: MapPin, label: 'Provinsi', nilai: place.provinsi },
    { Ikon: Compass, label: 'Wilayah', nilai: place.wilayah },
  ]
  const tab = 'h-12 flex-none px-2 text-sm md:px-4 md:text-base after:!bg-primary after:!h-[3px] after:!bottom-[-1px]'

  return (
    <article className="mx-auto max-w-[1080px] px-5 py-8 md:px-10">
      <Breadcrumb>
        <BreadcrumbList className="text-sm">
          <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Beranda</Link></BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink asChild><Link to="/jelajahi">Jelajahi</Link></BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>{place.nama}</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <header className="relative mt-5 h-[62svh] max-h-160 min-h-80 overflow-hidden rounded-lg shadow-kartu">
        <div ref={foto} className="size-full">
          <PlaceImage place={place} eager />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/55 to-transparent p-5 pt-28 text-white md:p-8 md:pt-32">
          <ul className="pointer-events-auto mb-3 flex flex-wrap gap-2" aria-label="Kategori">
            {place.kategori.map((k) => (
              <li key={k}>
                <Link to={`/jelajahi?kategori=${encodeURIComponent(k)}`} className="flex min-h-8 items-center rounded-full bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary-hover">
                  {k}
                </Link>
              </li>
            ))}
          </ul>
          <h1 className="text-3xl font-bold md:text-6xl">{place.nama}</h1>
          <p className="mt-2 flex items-center gap-2">
            <MapPin className="size-4" aria-hidden /> {place.provinsi}
          </p>
        </div>
        <BookmarkButton place={place} className="absolute top-4 right-4" />
      </header>

      <AnimatedContent distance={48}>
        <dl className="mt-6 grid gap-4 sm:grid-cols-3" aria-label="Informasi perjalanan">
          {info.map(({ Ikon, label, nilai }) => (
            <div key={label} className="flex items-center gap-4 rounded-lg bg-card p-4 shadow-sm">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent"><Ikon className="size-5" aria-hidden /></span>
              <div>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="font-semibold">{nilai}</dd>
              </div>
            </div>
          ))}
        </dl>
      <Bagikan place={place} />
      </AnimatedContent>

      <AnimatedContent distance={48}>
        <div className="mt-10">
        <Tabs defaultValue="tentang">
          <TabsList variant="line" className="!h-12 w-full justify-start gap-1 border-b p-0 md:gap-2">
            <TabsTrigger value="tentang" className={tab}>Tentang</TabsTrigger>
            <TabsTrigger value="aktivitas" className={tab}>Aktivitas</TabsTrigger>
            <TabsTrigger value="tips" className={tab}>Tips dan Akses</TabsTrigger>
          </TabsList>

          <TabsContent value="tentang" className="max-w-3xl pt-4 text-lg leading-relaxed">
            <p>{place.deskripsi}</p>
          </TabsContent>

          <TabsContent value="aktivitas" className="pt-4">
            <ul className="grid gap-3 sm:grid-cols-2">
              {place.aktivitas.map((a) => (
                <li key={a} className="flex items-start gap-3 rounded-lg border bg-card p-4 text-base">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent"><Check className="size-4" aria-hidden /></span>
                  {a}
                </li>
              ))}
            </ul>
          </TabsContent>

          <TabsContent value="tips" className="space-y-4 pt-4 text-base">
            <section className="rounded-lg border bg-card p-5">
              <h2 className="mb-3 flex items-center gap-2 font-semibold"><Lightbulb className="size-5" aria-hidden /> Tips</h2>
              <ul className="list-disc space-y-2 pl-5">
                {place.tips.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </section>
            <section className="rounded-lg border bg-card p-5">
              <h2 className="mb-3 flex items-center gap-2 font-semibold"><Route className="size-5" aria-hidden /> Akses</h2>
              <p>{place.akses}</p>
            </section>
          </TabsContent>
        </Tabs>
        </div>
      </AnimatedContent>

      {place.gambar.length > 0 && (
        <AnimatedContent distance={48}>
          <Galeri place={place} />
        </AnimatedContent>
      )}

      <AnimatedContent distance={48}>
        <section className="mt-12" aria-labelledby="lokasi">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 id="lokasi" className="text-2xl font-semibold">Lokasi</h2>
            <Button asChild className="h-11 gap-2 px-5 hover:bg-primary-hover">
              <a href={peta} target="_blank" rel="noreferrer">
                Buka di Google Maps <ExternalLink aria-hidden />
              </a>
            </Button>
          </div>
          <div className="h-80 overflow-hidden rounded-lg shadow-sm">
            <Suspense fallback={<Skeleton className="size-full" />}>
              <PlaceMap daftar={[place]} tunggal />
            </Suspense>
          </div>
        </section>
      </AnimatedContent>

      {serupa.length > 0 && (
        <AnimatedContent distance={48}>
          <section className="mt-16" aria-labelledby="serupa">
            <h2 id="serupa" className="mb-4 text-2xl font-semibold">Tempat serupa</h2>
            <PlaceGrid daftar={serupa} />
          </section>
        </AnimatedContent>
      )}
    </article>
  )
}

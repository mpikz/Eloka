import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ArrowRight, Search } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import BlurText from '@/components/BlurText'
import { BookmarkButton } from '@/components/BookmarkButton'
import { CarouselControls } from '@/components/CarouselControls'
import { PlaceImage } from '@/components/PlaceImage'
import { ProgressIndicator } from '@/components/ProgressIndicator'
import SplitText from '@/components/SplitText'
import { Button } from '@/components/ui/button'
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel'
import { Input } from '@/components/ui/input'
import { useReducedMotion } from '@/hooks/use-media'
import { places, WILAYAH, type Place } from '@/lib/data'
import { catatAsal } from '@/lib/transisi'
import { cn } from '@/lib/utils'

const DESKRIPSI: Record<string, string> = {
  Sumatra: 'Danau vulkanik, ngarai berdinding tegak, dan pantai berbatu granit di pulau besar paling barat.',
  Jawa: 'Matahari terbit di atas kaldera, candi berusia seribu tahun lebih, dan air terjun selebar tirai.',
  'Bali dan Nusa Tenggara': 'Tebing di atas laut toska, bukit savana Komodo, dan danau di dalam kaldera Rinjani.',
  Kalimantan: 'Susuri sungai mencari orangutan, berenang bersama penyu, dan bercermin di danau sebening kaca.',
  Sulawesi: 'Dinding karang Bunaken, rumah tongkonan Toraja, dan laut Wakatobi yang kaya.',
  Maluku: 'Pasir sehalus tepung, teluk yang tenang, dan pulau rempah yang penuh sejarah.',
  Papua: 'Gugusan karst Raja Ampat, danau berpulau, dan lembah hijau di pegunungan tengah.',
}

const perWilayah = WILAYAH.map((w) => places.filter((p) => p.wilayah === w))
const EASE = 'power3.out'

/** Latar lama tetap di bawah, latar baru crossfade sambil zoom 1.05 ke 1. */
function Latar({ place }: { place: Place }) {
  const [lapis, setLapis] = useState([place])
  const atas = useRef<HTMLDivElement>(null)
  if (lapis[lapis.length - 1].id !== place.id) setLapis([lapis[lapis.length - 1], place])

  useGSAP(
    () => {
      if (lapis.length < 2) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(atas.current, { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 0.9, ease: EASE })
      })
    },
    { dependencies: [place.id] },
  )

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {lapis.map((p, i) => (
        <div key={p.id} ref={i === lapis.length - 1 ? atas : undefined} className="absolute inset-0">
          <PlaceImage place={p} eager label={false} />
        </div>
      ))}
      <div className="absolute inset-0 bg-background/80 lg:bg-transparent lg:bg-linear-to-r lg:from-background/95 lg:via-background/75 lg:via-45% lg:to-background/0" />
      <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-background/90 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background to-transparent" />
    </div>
  )
}

function Kartu({ daftar, onSorot }: { daftar: Place[]; onSorot: (place: Place) => void }) {
  const [api, setApi] = useState<CarouselApi>()
  const [index, setIndex] = useState(0)
  const root = useRef<HTMLDivElement>(null)

  // latar mengikuti kartu aktif
  useEffect(() => {
    onSorot(daftar[index])
  }, [daftar, index, onSorot])

  useEffect(() => {
    if (!api) return
    const pilih = () => setIndex(api.selectedScrollSnap())
    api.on('select', pilih)
    api.on('reInit', pilih)
    return () => {
      api.off('select', pilih)
      api.off('reInit', pilih)
    }
  }, [api])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo('[data-masuk]', { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.7, stagger: 0.1, ease: EASE, clearProps: 'all' })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <Carousel
        setApi={setApi}
        opts={{ align: 'start', containScroll: false }}
        aria-label="Tempat di wilayah ini"
        // panah keyboard dipakai untuk mengganti wilayah, bukan menggeser kartu
        onKeyDownCapture={undefined}
      >
        <CarouselContent className="-ml-5 pb-5">
          {daftar.map((p, i) => (
            <CarouselItem key={p.id} className="basis-60 pl-5 md:basis-[290px]" aria-label={`${i + 1} dari ${daftar.length}`}>
              <div data-masuk>
                <div className={cn('transition-[margin] duration-700', i === index ? 'mt-0' : 'mt-10')}>
                  <div className="mb-3 w-fit max-w-full rounded-lg bg-card/90 px-3 py-1.5">
                    <h2 className="truncate text-sm font-semibold" title={p.nama}>{p.nama}</h2>
                    <p className="truncate text-sm text-muted-foreground">{p.provinsi}</p>
                  </div>
                  <div
                    className={cn(
                      'group relative rounded-lg shadow-md transition-[height] duration-700 ease-out',
                      i === index ? 'h-[var(--tinggi-kartu)]' : 'h-[calc(var(--tinggi-kartu)-75px)]',
                    )}
                  >
                    <Link to={`/tempat/${p.id}`} aria-label={`Lihat detail ${p.nama}`} onFocus={() => api?.scrollTo(i)} onClick={(e) => catatAsal(p.id, e.currentTarget)} className="absolute inset-0 overflow-hidden rounded-lg">
                      <PlaceImage place={p} eager={i < 2} />
                    </Link>
                    <BookmarkButton place={p} className="absolute top-3 right-3" />
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <CarouselControls index={index} total={daftar.length} onPrev={() => api?.scrollPrev()} onNext={() => api?.scrollNext()} />
    </div>
  )
}

export function HeroSlider() {
  const [aktif, setAktif] = useState(0)
  const [q, setQ] = useState('')
  const [sorot, setSorot] = useState<Place>()
  const navigate = useNavigate()
  const diam = useReducedMotion()

  const wilayah = WILAYAH[aktif]
  const daftar = perWilayah[aktif]
  // tempat tanpa foto tidak mengganti latar dengan placeholder
  const utama = sorot?.wilayah === wilayah && sorot.gambar.length > 0 ? sorot : (daftar.find((p) => p.gambar.length > 0) ?? daftar[0])
  const kataTerpanjang = Math.max(...wilayah.split(' ').map((k) => k.length))
  const duaBaris = wilayah.length > 12

  const geser = useCallback((arah: number) => setAktif((a) => (a + arah + WILAYAH.length) % WILAYAH.length), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if ((e.target as Element).closest('input, textarea, select, [role="dialog"]')) return
      geser(e.key === 'ArrowRight' ? 1 : -1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [geser])

  const cari = (e: FormEvent) => {
    e.preventDefault()
    navigate(q.trim() ? `/jelajahi?q=${encodeURIComponent(q.trim())}` : '/jelajahi')
  }

  // ukuran judul mengikuti kata terpanjang agar tidak menabrak carousel
  const gayaJudul = {
    '--judul-desktop': `min(${duaBaris ? 80 : 108}px, calc((55vw - 150px) / ${(kataTerpanjang * 0.76).toFixed(2)}))`,
    '--judul-kecil': `min(72px, calc((100vw - 40px) / ${(kataTerpanjang * 0.76).toFixed(2)}))`,
  } as React.CSSProperties

  return (
    <section
      aria-label="Jelajahi per wilayah"
      className="relative isolate flex min-h-svh flex-col overflow-hidden [--tinggi-kartu:320px] md:[--tinggi-kartu:412px] lg:h-svh lg:min-h-170 lg:[--tinggi-kartu:clamp(300px,50svh,412px)]"
    >
      <div className="absolute inset-0 -z-10">
        <Latar place={utama} />
      </div>


      <div className="order-3 pb-6 lg:absolute lg:top-1/2 lg:left-8 lg:order-none lg:-translate-y-1/2 lg:pb-0">
        <ProgressIndicator labels={WILAYAH} aktif={aktif} onPilih={setAktif} />
      </div>

      <div className="px-5 pt-28 md:px-10 lg:absolute lg:top-1/2 lg:left-[107px] lg:w-[calc(55vw-131px)] lg:-translate-y-1/2 lg:px-0 lg:pt-0">
        <div style={gayaJudul} className="[--judul:min(44px,var(--judul-kecil))] md:[--judul:var(--judul-kecil)] lg:[--judul:var(--judul-desktop)]">
          <SplitText
            key={wilayah}
            tag="h1"
            text={wilayah.toUpperCase()}
            splitType="words, chars"
            trigger="load"
            textAlign="left"
            delay={30}
            duration={0.7}
            className="text-[length:var(--judul)] leading-[1.02] font-bold"
          />
        </div>
        <div className="mt-4 max-w-[560px] text-base leading-relaxed text-muted-foreground">
          {diam ? (
            <p>{DESKRIPSI[wilayah]}</p>
          ) : (
            <BlurText key={wilayah} text={DESKRIPSI[wilayah]} trigger="load" delay={25} stepDuration={0.25} distance={12} blur={6} />
          )}
        </div>
        <form role="search" onSubmit={cari} className="relative mt-7 max-w-[440px]">
          <label htmlFor="cari-hero" className="sr-only">Cari tempat</label>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 opacity-80" aria-hidden />
          <Input
            id="cari-hero"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari pantai, gunung, atau kota..."
            className="h-12 bg-card pl-12 text-base md:text-base"
          />
        </form>
        <Button asChild className="group mt-4 h-12 gap-6 px-6 text-base hover:bg-primary-hover">
          <Link to={`/jelajahi?wilayah=${encodeURIComponent(wilayah)}`}>
            Jelajahi
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </Button>
      </div>

      <div className="mt-10 min-w-0 overflow-hidden pb-12 pl-5 md:pl-10 lg:absolute lg:top-1/2 lg:right-0 lg:left-[55%] lg:mt-0 lg:-translate-y-[45%] lg:pl-0">
        <Kartu key={wilayah} daftar={daftar} onSorot={setSorot} />
      </div>
    </section>
  )
}

import { Link, useNavigate } from 'react-router-dom'
import AnimatedContent from '@/components/AnimatedContent'
import { BulanIni } from '@/components/BulanIni'
import CountUp from '@/components/CountUp'
import DriftWall from '@/components/DriftWall'
import { HeroSlider } from '@/components/HeroSlider'
import { PlaceGrid } from '@/components/PlaceCard'
import SpotlightCard from '@/components/SpotlightCard'
import { useMedia } from '@/hooks/use-media'
import { useMeta } from '@/hooks/use-meta'
import { IKON } from '@/lib/ikon'
import { catatAsal } from '@/lib/transisi'
import { cn } from '@/lib/utils'
import { jumlahProvinsi, KATEGORI, places, tempatPilihan } from '@/lib/data'

// diambil berselang agar ringan tetapi tetap mewakili semua wilayah
const dinding = places
  .filter((p, i) => p.gambar.length > 0 && i % 9 < 4)
  .slice(0, 24)
  .map((p) => ({ image: p.gambar[0].src, title: p.nama, href: `/tempat/${p.id}` }))

const bagian = 'mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20'
const judul = 'mb-8 text-3xl font-semibold md:text-4xl'

export default function Beranda() {
  const navigate = useNavigate()
  const kecil = useMedia('(max-width: 640px)')
  useMeta('Jelajahi tempat indah di Indonesia', 'Cari ide pantai, gunung, danau, dan budaya di seluruh Indonesia berdasarkan nama, wilayah, atau kategori.')

  return (
    <>
      <HeroSlider />

      <section className={bagian} aria-labelledby="judul-kategori">
        <AnimatedContent distance={40}>
          <h2 id="judul-kategori" className={judul}>Mau ke mana kali ini?</h2>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-7">
            {KATEGORI.map((k) => {
              const Ikon = IKON[k]
              return (
                <li key={k}>
                  <SpotlightCard
                    className="h-full !rounded-lg !p-0"
                    theme="light"
                    spotlightColor="#b9c255"
                    intensity={0.6}
                    style={{ '--spotlight-card-surface': 'var(--card)' } as React.CSSProperties}
                  >
                    <Link to={`/jelajahi?kategori=${encodeURIComponent(k)}`} className="relative z-10 flex h-full flex-col gap-4 rounded-lg p-4">
                      <Ikon className="size-7" aria-hidden />
                      <span className="text-sm font-semibold">{k}</span>
                      <span className="text-sm text-muted-foreground">{places.filter((p) => p.kategori.includes(k)).length} tempat</span>
                    </Link>
                  </SpotlightCard>
                </li>
              )
            })}
          </ul>
        </AnimatedContent>
      </section>

      <BulanIni />

      <section className={cn(bagian, 'pt-0 md:pt-0')} aria-labelledby="judul-pilihan">
        <h2 id="judul-pilihan" className={judul}>Tempat pilihan</h2>
        <PlaceGrid daftar={tempatPilihan} beranimasi />
      </section>

      <section aria-labelledby="judul-dinding" className="pb-16">
        <h2 id="judul-dinding" className="mx-auto mb-2 max-w-[1440px] px-5 text-3xl font-semibold md:px-10 md:text-4xl">Keliling Nusantara</h2>
        <p className="mx-auto mb-6 max-w-[1440px] px-5 text-muted-foreground md:px-10">Klik foto untuk melihat tempatnya.</p>
        <div className="h-[420px] md:h-[560px]">
          <DriftWall
            items={dinding}
            columns={kecil ? 3 : 6}
            tileWidth={kecil ? 150 : 250}
            tileHeight={kecil ? 110 : 170}
            radius={8}
            gap={14}
            speed={28}
            dim={1}
            overlayColor="transparent"
            fade={0.35}
            onSelect={(href, el) => {
              catatAsal(href.split('/').pop()!, el)
              navigate(href)
            }}
          />
        </div>
      </section>

      <section className="border-y bg-card" aria-label="Statistik">
        <dl className="mx-auto grid max-w-3xl grid-cols-2 gap-6 px-5 py-12 text-center">
          {[
            ['Tempat indah', places.length],
            ['Provinsi', jumlahProvinsi],
          ].map(([label, nilai]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="text-5xl font-bold md:text-6xl">
                <CountUp to={Number(nilai)} duration={1.2} />
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}

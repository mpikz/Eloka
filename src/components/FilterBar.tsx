import { LayoutGrid, SlidersHorizontal, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { KATEGORI, places, WILAYAH } from '@/lib/data'
import { IKON } from '@/lib/ikon'
import { cn } from '@/lib/utils'

export type Filter = { q: string; wilayah: string; kategori: string; urut: 'az' | 'za' }
type Props = { filter: Filter; onUbah: (perubahan: Partial<Filter>) => void; onHapus: () => void }

const SEMUA = 'semua'

function Pilih({ label, nilai, opsi, onUbah }: { label: string; nilai: string; opsi: [string, string][]; onUbah: (v: string) => void }) {
  return (
    <Select value={nilai} onValueChange={onUbah}>
      <SelectTrigger aria-label={label} className="w-full cursor-pointer rounded-full border-transparent bg-card px-4 text-sm shadow-sm transition hover:shadow-md data-[size=default]:h-11 md:w-56">
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper">
        {opsi.map(([v, teks]) => (
          <SelectItem key={v} value={v} className="min-h-10">{teks}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function Pilihan({ filter, onUbah }: Omit<Props, 'onHapus'>) {
  return (
    <>
      <Pilih
        label="Filter wilayah"
        nilai={filter.wilayah || SEMUA}
        opsi={[[SEMUA, 'Semua wilayah'], ...WILAYAH.map((w): [string, string] => [w, w])]}
        onUbah={(v) => onUbah({ wilayah: v === SEMUA ? '' : v })}
      />
      <Pilih
        label="Urutkan"
        nilai={filter.urut}
        opsi={[['az', 'Nama A-Z'], ['za', 'Nama Z-A']]}
        onUbah={(v) => onUbah({ urut: v as Filter['urut'] })}
      />
    </>
  )
}

export function Kategori({ nilai, onUbah }: { nilai: string; onUbah: (kategori: string) => void }) {
  const chip = 'flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border-2 border-transparent px-4 text-sm font-medium shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95'
  return (
    <div role="group" aria-label="Filter kategori" className="-mx-5 flex gap-2 overflow-x-auto px-5 pt-1 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
      {['', ...KATEGORI].map((k) => {
        const Ikon = k ? IKON[k as (typeof KATEGORI)[number]] : LayoutGrid
        const aktif = nilai === k
        const jumlah = k ? places.filter((p) => p.kategori.includes(k)).length : places.length
        return (
          <button key={k} type="button" aria-pressed={aktif} onClick={() => onUbah(aktif ? '' : k)} className={cn(chip, aktif ? 'bg-primary' : 'bg-card hover:border-primary')}>
            <Ikon className="size-4" aria-hidden />
            {k || 'Semua'}
            <span className={cn('rounded-full px-1.5 text-xs', aktif ? 'bg-card' : 'bg-accent')}>{jumlah}</span>
          </button>
        )
      })}
    </div>
  )
}

export function FilterBar({ filter, onUbah, onHapus }: Props) {
  const aktif = (
    [
      ['q', filter.q && `Kata kunci: ${filter.q}`],
      ['wilayah', filter.wilayah],
      ['kategori', filter.kategori],
    ] as const
  ).filter(([, teks]) => teks)

  return (
    <div className="flex flex-col gap-4">
      <Kategori nilai={filter.kategori} onUbah={(kategori) => onUbah({ kategori })} />
      <div className="hidden gap-3 md:flex">
        <Pilihan filter={filter} onUbah={onUbah} />
      </div>
      <Drawer>
        <DrawerTrigger asChild>
          <Button variant="secondary" className="h-11 gap-2 rounded-full md:hidden">
            <SlidersHorizontal aria-hidden /> Wilayah dan urutan
          </Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Filter</DrawerTitle>
            <DrawerDescription>Pilih wilayah dan urutan nama.</DrawerDescription>
          </DrawerHeader>
          <div className="flex flex-col gap-3 px-4">
            <Pilihan filter={filter} onUbah={onUbah} />
          </div>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button className="h-11 hover:bg-primary-hover">Lihat hasil</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      {aktif.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {aktif.map(([kunci, teks]) => (
            <Badge key={kunci} asChild variant="secondary" className="h-9 gap-2 px-3 text-sm">
              <button type="button" onClick={() => onUbah({ [kunci]: '' })} aria-label={`Hapus filter ${teks}`}>
                {teks}
                <X aria-hidden />
              </button>
            </Badge>
          ))}
          <Button variant="link" className="h-9 text-sm text-foreground underline" onClick={onHapus}>
            Hapus filter
          </Button>
        </div>
      )}
    </div>
  )
}

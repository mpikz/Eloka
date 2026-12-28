import { useEffect, useState } from 'react'
import { MapPin, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { places, WILAYAH } from '@/lib/data'

export function SearchCommand() {
  const [buka, setBuka] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        setBuka((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const pilih = (ke: string) => {
    setBuka(false)
    navigate(ke)
  }

  return (
    <>
      <Button
        size="icon"
        aria-label="Cari tempat"
        onClick={() => setBuka(true)}
        className="size-11 rounded-full bg-card text-foreground shadow-md hover:bg-accent"
      >
        <Search className="size-5" aria-hidden />
      </Button>
      <CommandDialog open={buka} onOpenChange={setBuka} title="Cari tempat" description="Ketik nama, provinsi, atau kategori">
        <Command>
          <CommandInput placeholder="Cari pantai, gunung, atau kota..." />
          <CommandList>
            <CommandEmpty>Belum ada tempat yang cocok.</CommandEmpty>
            {WILAYAH.map((w) => (
              <CommandGroup key={w} heading={w}>
                {places
                  .filter((p) => p.wilayah === w)
                  .map((p) => (
                    <CommandItem key={p.id} value={p.nama} keywords={[p.provinsi, p.wilayah, ...p.kategori]} onSelect={() => pilih(`/tempat/${p.id}`)}>
                      <MapPin aria-hidden />
                      <span>{p.nama}</span>
                      <span className="text-muted-foreground">{p.provinsi}</span>
                    </CommandItem>
                  ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

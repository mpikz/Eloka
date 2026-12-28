import { Bookmark } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useFavorites } from '@/hooks/use-favorites'
import type { Place } from '@/lib/data'
import { cn } from '@/lib/utils'

export function BookmarkButton({ place, className }: { place: Place; className?: string }) {
  const { ids, toggle } = useFavorites()
  const aktif = ids.includes(place.id)
  return (
    <Button
      type="button"
      size="icon"
      aria-pressed={aktif}
      aria-label={`${aktif ? 'Hapus' : 'Simpan'} ${place.nama} ${aktif ? 'dari' : 'ke'} Favorit`}
      onClick={() => toggle(place.id, place.nama)}
      className={cn('size-11 rounded-full bg-card text-foreground shadow-md hover:bg-accent', className)}
    >
      <Bookmark className={cn('size-5', aktif && 'fill-current')} aria-hidden />
    </Button>
  )
}

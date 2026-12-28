import { useState } from 'react'
import { ImageIcon } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import type { Place } from '@/lib/data'
import { cn } from '@/lib/utils'

type Props = { place: Place; index?: number; eager?: boolean; className?: string; label?: boolean }

export function PlaceImage({ place, index = 0, eager, className, label = true }: Props) {
  const [status, setStatus] = useState<'muat' | 'siap' | 'gagal'>('muat')
  const gambar = place.gambar[index]

  if (!gambar || status === 'gagal') {
    return (
      <div
        role="img"
        aria-label={`Foto ${place.nama} belum tersedia`}
        className={cn('flex size-full flex-col items-center justify-center gap-2 bg-linear-to-br from-denim/40 to-primary/40 p-4 text-center', className)}
      >
        {label && (
          <>
            <ImageIcon className="size-6 opacity-70" aria-hidden />
            <span className="text-sm font-semibold">{place.nama}</span>
          </>
        )}
      </div>
    )
  }

  return (
    <div className={cn('relative size-full overflow-hidden', className)}>
      {status === 'muat' && <Skeleton className="absolute inset-0 rounded-none" />}
      <img
        src={gambar.src}
        alt={gambar.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        onLoad={() => setStatus('siap')}
        onError={() => setStatus('gagal')}
        className="relative size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    </div>
  )
}

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Props = { index: number; total: number; onPrev: () => void; onNext: () => void }

export function CarouselControls({ index, total, onPrev, onNext }: Props) {
  const gaya = 'size-11 rounded-full bg-card text-foreground shadow-sm hover:bg-primary'
  return (
    <div className="flex items-center gap-2">
      <Button size="icon" className={gaya} onClick={onPrev} disabled={index === 0} aria-label="Kartu sebelumnya">
        <ChevronLeft className="size-5" aria-hidden />
      </Button>
      <Button size="icon" className={gaya} onClick={onNext} disabled={index >= total - 1} aria-label="Kartu berikutnya">
        <ChevronRight className="size-5" aria-hidden />
      </Button>
      <p className="ml-2 rounded-full bg-card px-3 py-1 text-sm font-medium tabular-nums" aria-live="polite">
        {index + 1} / {total}
      </p>
    </div>
  )
}

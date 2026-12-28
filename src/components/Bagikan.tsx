import { Link2, MessageCircle } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { NAMA_WEB, type Place } from '@/lib/data'

export function Bagikan({ place }: { place: Place }) {
  const tautan = `${window.location.origin}/tempat/${place.id}`
  const pesan = `${place.nama}, ${place.provinsi} di ${NAMA_WEB}: ${tautan}`

  const salin = async () => {
    try {
      await navigator.clipboard.writeText(tautan)
      toast('Tautan disalin', { description: place.nama })
    } catch {
      toast('Tautan tidak bisa disalin di browser ini', { description: tautan })
    }
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-semibold">Bagikan</span>
      <Button asChild variant="secondary" className="h-11 gap-2 rounded-full px-4">
        <a href={`https://wa.me/?text=${encodeURIComponent(pesan)}`} target="_blank" rel="noreferrer">
          <MessageCircle aria-hidden /> WhatsApp
        </a>
      </Button>
      <Button variant="secondary" className="h-11 cursor-pointer gap-2 rounded-full px-4" onClick={salin}>
        <Link2 aria-hidden /> Salin tautan
      </Button>
    </div>
  )
}

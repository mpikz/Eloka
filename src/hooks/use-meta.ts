import { useEffect } from 'react'
import { NAMA_WEB } from '@/lib/data'

export function useMeta(judul: string, deskripsi: string) {
  useEffect(() => {
    document.title = `${judul} — ${NAMA_WEB}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', deskripsi)
  }, [judul, deskripsi])
}

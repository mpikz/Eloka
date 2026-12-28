import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ambilAsal } from '@/lib/transisi'

export function useFotoMelebar(ref: RefObject<HTMLElement | null>, id: string, src?: string) {
  useLayoutEffect(() => {
    const tujuan = ref.current
    const asal = ambilAsal(id)
    if (!tujuan || !asal || !src || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    window.scrollTo(0, 0)
    const akhir = tujuan.getBoundingClientRect()
    const terbang = document.createElement('img')
    terbang.src = src
    terbang.alt = ''
    terbang.setAttribute('aria-hidden', 'true')
    Object.assign(terbang.style, { position: 'fixed', zIndex: '50', objectFit: 'cover', borderRadius: '8px', pointerEvents: 'none' })
    document.body.appendChild(terbang)
    tujuan.style.visibility = 'hidden'

    const selesai = () => {
      tujuan.style.visibility = ''
      terbang.remove()
    }
    const animasi = gsap.fromTo(
      terbang,
      { left: asal.kotak.left, top: asal.kotak.top, width: asal.kotak.width, height: asal.kotak.height },
      { left: akhir.left, top: akhir.top, width: akhir.width, height: akhir.height, duration: 0.75, ease: 'power3.inOut', onComplete: selesai },
    )
    return () => {
      animasi.kill()
      selesai()
    }
  }, [ref, id, src])
}

import { useLayoutEffect, useRef, type RefObject } from 'react'
import { gsap } from 'gsap'

/**
 * Saat isi daftar berubah, kartu yang bertahan meluncur dari posisi lamanya
 * dan kartu baru muncul membesar. Butuh atribut data-id di tiap anak.
 */
export function useKartuPindah(ref: RefObject<HTMLElement | null>, urutan: string) {
  const lama = useRef<Map<string, { x: number; y: number }> | null>(null)

  useLayoutEffect(() => {
    const anak = [...(ref.current?.children ?? [])] as HTMLElement[]
    const sebelum = lama.current
    // offsetLeft/Top tidak terpengaruh transform, jadi aman dibaca saat animasi masih jalan
    lama.current = new Map(anak.map((el) => [el.dataset.id!, { x: el.offsetLeft, y: el.offsetTop }]))
    if (!sebelum || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let urutBaru = 0
    anak.forEach((el) => {
      const dulu = sebelum.get(el.dataset.id!)
      if (dulu) {
        gsap.fromTo(el, { x: dulu.x - el.offsetLeft, y: dulu.y - el.offsetTop, opacity: 1, scale: 1 }, { x: 0, y: 0, duration: 0.65, ease: 'power3.inOut', overwrite: true })
      } else {
        gsap.fromTo(el, { x: 0, y: 30, opacity: 0, scale: 0.85 }, { y: 0, opacity: 1, scale: 1, duration: 0.55, delay: 0.15 + Math.min(urutBaru++, 8) * 0.05, ease: 'power3.out', overwrite: true })
      }
    })
  }, [ref, urutan])
}

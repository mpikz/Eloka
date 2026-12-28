import { useRef, type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ambilAsal } from '@/lib/transisi'

/** Halaman baru muncul halus. Dipasang dengan key={pathname}. */
export function TransisiHalaman({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // saat foto kartu sedang melebar, halaman cukup memudar tanpa bergeser
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: ambilAsal() ? 0 : 28 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'all', onComplete: () => ScrollTrigger.refresh() },
      )
    })
  })

  return <div ref={ref}>{children}</div>
}

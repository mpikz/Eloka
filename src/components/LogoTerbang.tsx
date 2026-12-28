import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, useGSAP)

const NAVY = '#1d3d62'
// satu ombak berulang tiap 720 satuan, digeser tepat satu ulangan agar mulus
const ombak = 'M0 40' + ' q180 -34 360 0 t360 0'.repeat(4) + ' V200 H0 Z'
const laut = [
  { warna: '#8fbbe6', lama: 15, bawah: 'bottom-6 md:bottom-10' },
  { warna: 'var(--denim)', lama: 10, bawah: 'bottom-0 md:bottom-2' },
  { warna: '#3d76b4', lama: 7, bawah: '-bottom-6 md:-bottom-8' },
]

function Kelapa({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 200 260" className={`absolute ${className}`}>
      <path d="M92 260 C96 190 100 130 118 82 L128 86 C114 136 112 196 112 260 Z" fill={NAVY} />
      <g className="daun" fill="#4f7a3a">
        <path d="M122 84 C90 52 50 48 14 72 C52 66 88 72 122 84 Z" />
        <path d="M122 84 C100 40 66 18 30 22 C66 34 98 58 122 84 Z" />
        <path d="M122 84 C118 46 134 18 166 8 C148 30 134 56 122 84 Z" />
        <path d="M122 84 C142 52 172 42 198 54 C170 56 144 68 122 84 Z" />
        <path d="M122 84 C152 74 180 88 192 114 C170 96 146 88 122 84 Z" />
        <path d="M122 84 C96 80 66 96 54 126 C76 104 98 90 122 84 Z" />
      </g>
    </svg>
  )
}

/** Pemandangan hiasan di footer: pesawat mendarat di logo di atas gunung dan laut. */
export function LogoTerbang() {
  const akar = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = akar.current!
      const q = gsap.utils.selector(el)
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // gerak berulang hanya jalan saat footer terlihat
        const ulang: gsap.core.Tween[] = []
        const putar = (t: gsap.core.Tween) => ulang.push(t.pause())

        q('.ombak').forEach((o, i) => putar(gsap.fromTo(o, { x: 0 }, { x: -720, duration: laut[i].lama, ease: 'none', repeat: -1 })))
        q('.awan').forEach((a, i) => putar(gsap.fromTo(a, { x: () => -a.offsetWidth }, { x: () => el.offsetWidth, duration: 38 + i * 14, ease: 'none', repeat: -1 }).progress([0.2, 0.55, 0.8][i])))
        putar(gsap.fromTo(q('.daun'), { rotation: -3 }, { rotation: 4, svgOrigin: '122 84', duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }))
        putar(gsap.fromTo(q('.kapal'), { x: () => -160 }, { x: () => el.offsetWidth + 40, duration: 34, ease: 'none', repeat: -1 }).progress(0.3))
        putar(gsap.fromTo(q('.goyang'), { rotation: -4, y: 0 }, { rotation: 4, y: 7, duration: 1.7, ease: 'sine.inOut', yoyo: true, repeat: -1 }))
        putar(gsap.fromTo(q('.burung'), { x: () => el.offsetWidth + 60, y: 0 }, { x: -160, y: -50, duration: 22, ease: 'none', repeat: -1 }).progress(0.35))
        putar(gsap.to(q('.sayap'), { scaleY: -0.6, transformOrigin: '50% 100%', duration: 0.42, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.12 }))
        putar(gsap.to(q('.sinar'), { scale: 1.35, opacity: 0, duration: 2.8, ease: 'sine.out', repeat: -1 }))

        // lapisan naik mengikuti gulir
        const gulir = { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 }
        gsap.fromTo(q('.matahari'), { yPercent: 130 }, { yPercent: 0, ease: 'none', scrollTrigger: gulir })
        gsap.fromTo(q('.jauh'), { yPercent: 34 }, { yPercent: 0, ease: 'none', scrollTrigger: gulir })
        gsap.fromTo(q('.dekat'), { yPercent: 62 }, { yPercent: 0, ease: 'none', scrollTrigger: gulir })

        // jalur pesawat, berakhir menanjak searah badan pesawat
        const kotak = el.getBoundingClientRect()
        const pesawat = q('.pesawat')[0]
        const p = pesawat.getBoundingClientRect()
        const W = kotak.width, H = kotak.height
        const akhir = { x: p.left - kotak.left + p.width / 2, y: p.top - kotak.top + p.height / 2 }
        const titik = [
          { x: -0.12 * W, y: 0.7 * H },
          { x: 0.14 * W, y: 0.34 * H },
          { x: 0.4 * W, y: 0.08 * H },
          { x: 0.55 * W, y: 0.38 * H },
          { x: akhir.x - 0.1 * W, y: akhir.y + 0.062 * W },
          akhir,
        ]
        q('.jejak').forEach((s) => s.setAttribute('viewBox', `0 0 ${W} ${H}`))
        const d = MotionPathPlugin.rawPathToString(MotionPathPlugin.arrayToRawPath(titik, { curviness: 1.3 }))
        q('.jalur').forEach((j) => j.setAttribute('d', d))

        const masuk = gsap
          .timeline({ paused: true })
          .set(q('.jejak'), { autoAlpha: 1 })
          .fromTo(q('.huruf'), { clipPath: 'inset(0 100% 0 0)', y: 40 }, { clipPath: 'inset(0 0% 0 0)', y: 0, duration: 1.7, ease: 'power2.inOut' })
          .fromTo(q('.buka'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 3, ease: 'power1.inOut' }, 0.5)
          .fromTo(
            pesawat,
            { autoAlpha: 1, scale: 0.45 },
            { scale: 1, duration: 3, ease: 'power1.inOut', motionPath: { path: titik.map((t) => ({ x: t.x - akhir.x, y: t.y - akhir.y })), curviness: 1.3, autoRotate: 32 } },
            0.5,
          )
          // luruskan badan pesawat persis seperti di logo
          .to(pesawat, { x: 0, y: 0, rotation: 0, duration: 0.5, ease: 'power2.out' })
          .to(q('.jejak'), { opacity: 0.35, duration: 1.2 })
        gsap.set(pesawat, { autoAlpha: 0 })

        const layang = gsap.to(q('.layang'), { y: -9, x: 5, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true })
        ulang.push(layang)

        const lihat = new IntersectionObserver(
          ([e]) => {
            ulang.forEach((t) => (e.isIntersecting ? t.play() : t.pause()))
            if (e.intersectionRatio > 0.45) masuk.play()
          },
          { threshold: [0, 0.5] },
        )
        lihat.observe(el)
        // tinggi halaman berubah saat foto dimuat
        const ukur = new ResizeObserver(() => ScrollTrigger.refresh())
        ukur.observe(document.body)
        return () => {
          lihat.disconnect()
          ukur.disconnect()
        }
      })
    },
    { scope: akar },
  )

  return (
    <div ref={akar} aria-hidden className="pointer-events-none relative h-[440px] select-none overflow-hidden bg-linear-to-b from-background via-[#cfe4f8] to-[#f3f4d8] md:h-[640px]">
      {/* matahari */}
      <div className="matahari absolute bottom-[24%] left-[14%] size-24 md:size-40">
        <span className="sinar absolute inset-0 rounded-full bg-[#ffe9a3]" />
        <span className="absolute inset-0 rounded-full bg-linear-to-b from-[#fff3c4] to-[#ffd86b]" />
      </div>

      {['top-[12%] w-36 md:w-56', 'top-[34%] w-24 md:w-40', 'top-[6%] w-28 md:w-44'].map((c) => (
        <svg key={c} viewBox="0 0 200 70" className={`awan absolute left-0 ${c}`}>
          <path d="M20 66 a22 20 0 0 1 14 -36 a34 30 0 0 1 62 -12 a30 26 0 0 1 52 14 a20 18 0 0 1 34 34 Z" fill="#fff" opacity="0.85" />
        </svg>
      ))}

      <div className="burung absolute top-[18%] left-0 flex items-end gap-3">
        {[22, 16, 18].map((l, i) => (
          <svg key={i} viewBox="0 0 40 16" width={l} style={{ marginBottom: i * 7 }}>
            <path className="sayap" d="M2 12 Q11 0 20 11 Q29 0 38 12" fill="none" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
          </svg>
        ))}
      </div>

      {/* jejak putus-putus, dibuka sepanjang jalur pesawat */}
      <svg className="jejak invisible absolute inset-0 size-full" preserveAspectRatio="none">
        <mask id="buka-jejak" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="6000">
          <path className="jalur buka" pathLength={1} fill="none" stroke="#fff" strokeWidth="16" strokeDasharray="1 1" />
        </mask>
        <path className="jalur" mask="url(#buka-jejak)" fill="none" stroke={NAVY} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 12" />
      </svg>

      <div className="relative mx-auto mt-8 w-[84%] max-w-[700px] md:mt-12">
        <img src="/logo-tulisan.webp?v=2" alt="" width={1090} height={440} className="huruf block h-auto w-full" />
        <div className="pesawat absolute top-0 left-[80.64%] w-[17.06%]">
          <img src="/logo-pesawat.webp?v=2" alt="" width={186} height={155} className="layang block h-auto w-full" />
        </div>
      </div>

      {/* gunung jauh */}
      <svg className="jauh absolute inset-x-0 bottom-8 h-[46%] w-full md:bottom-12" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice">
        <path d="M0 300 V230 L150 170 L260 220 L470 70 Q500 56 530 70 L700 215 L820 160 L1000 40 Q1032 24 1064 40 L1260 200 L1350 165 L1440 205 V300 Z" fill="#9fc0e3" />
        <path d="M443 89 L470 70 Q500 56 530 70 L562 97 L535 92 L515 108 L492 90 L470 104 Z M961 66 L1000 40 Q1032 24 1064 40 L1103 72 L1072 66 L1050 86 L1026 64 L1000 82 Z" fill="#f4f9fe" />
      </svg>
      {/* bukit dekat */}
      <svg className="dekat absolute inset-x-0 bottom-8 h-[30%] w-full md:bottom-12" viewBox="0 0 1440 200" preserveAspectRatio="xMidYMax slice">
        <path d="M0 200 V80 C120 30 220 60 330 110 C430 155 520 90 640 100 C760 110 800 175 920 150 C1060 118 1150 40 1280 62 C1360 76 1400 100 1440 90 V200 Z" fill="var(--primary)" />
        <path d="M0 200 V140 C160 100 300 175 480 165 C660 155 740 190 900 190 C1100 190 1220 115 1440 140 V200 Z" fill="#8fa33c" />
      </svg>

      <Kelapa className="bottom-6 -left-6 h-40 md:bottom-10 md:left-4 md:h-72" />
      <Kelapa className="bottom-6 -right-8 h-32 -scale-x-100 md:bottom-10 md:right-6 md:h-56" />

      {laut.map((l, i) => (
        <div key={l.warna} className="contents">
          <svg className={`absolute inset-x-0 h-20 w-full md:h-28 ${l.bawah}`} viewBox="0 0 1440 200" preserveAspectRatio="none">
            <path className="ombak" d={ombak} fill={l.warna} />
          </svg>
          {i === 0 && (
            <div className="kapal absolute bottom-16 left-0 w-20 md:bottom-24 md:w-32">
              <svg viewBox="0 0 130 100" className="goyang w-full">
                <path d="M58 8 V74 M92 24 V74" stroke={NAVY} strokeWidth="3" />
                <path d="M55 12 L18 68 H55 Z M62 16 L86 68 H62 Z M95 30 L118 68 H95 Z" fill="#fff" />
                <path d="M6 72 H124 L106 92 H26 Z" fill={NAVY} />
              </svg>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

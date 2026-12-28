import { useState } from 'react'

const KEY = 'eloka:rencana'
const PER_HARI = 2

const baca = (): string[][] => {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(data) ? data.filter(Array.isArray).map((h) => h.filter((x): x is string => typeof x === 'string')) : []
  } catch {
    return []
  }
}

/** Menyamakan rencana tersimpan dengan daftar favorit saat ini. */
function selaraskan(simpanan: string[][], favorit: string[]) {
  if (!simpanan.length) {
    return Array.from({ length: Math.ceil(favorit.length / PER_HARI) }, (_, i) => favorit.slice(i * PER_HARI, (i + 1) * PER_HARI))
  }
  const terpakai = new Set<string>()
  const hari = simpanan.map((h) => h.filter((id) => favorit.includes(id) && !terpakai.has(id) && terpakai.add(id)))
  hari[hari.length - 1].push(...favorit.filter((id) => !terpakai.has(id)))
  return hari
}

export function useRencana(favorit: string[]) {
  const [simpanan, setSimpanan] = useState(baca)
  const hari = selaraskan(simpanan, favorit)

  const simpan = (baru: string[][]) => {
    setSimpanan(baru)
    try {
      localStorage.setItem(KEY, JSON.stringify(baru))
    } catch {
      // penyimpanan diblokir: rencana tetap berlaku selama halaman terbuka
    }
  }
  const salin = () => hari.map((h) => [...h])

  return {
    hari,
    /** Geser satu urutan; di ujung hari, pindah ke hari sebelah. */
    geser(h: number, i: number, arah: -1 | 1) {
      const baru = salin()
      const j = i + arah
      if (j >= 0 && j < baru[h].length) [baru[h][i], baru[h][j]] = [baru[h][j], baru[h][i]]
      else if (baru[h + arah]) {
        const [id] = baru[h].splice(i, 1)
        if (arah < 0) baru[h - 1].push(id)
        else baru[h + 1].unshift(id)
      }
      simpan(baru)
    },
    pindah(h: number, i: number, tujuan: number) {
      const baru = salin()
      const [id] = baru[h].splice(i, 1)
      baru[tujuan].push(id)
      simpan(baru)
    },
    tambahHari: () => simpan([...hari, []]),
    hapusHari: (h: number) => simpan(hari.filter((_, i) => i !== h)),
  }
}

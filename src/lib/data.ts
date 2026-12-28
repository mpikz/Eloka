import raw from '@/data/places.json'

export const NAMA_WEB = 'Eloka'

export const WILAYAH = ['Sumatra', 'Jawa', 'Bali dan Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku', 'Papua'] as const
export const KATEGORI = ['Pantai', 'Gunung', 'Danau', 'Air Terjun', 'Bawah Laut', 'Budaya', 'Hutan dan Lembah'] as const

export type Gambar = { src: string; alt: string; kredit: string; sumber?: string }
export type Place = {
  id: string
  nama: string
  provinsi: string
  wilayah: string
  kategori: string[]
  deskripsi: string
  waktuTerbaik: string
  aktivitas: string[]
  tips: string[]
  akses: string
  koordinat: { lat: number; lng: number }
  gambar: Gambar[]
  perluVerifikasi: string[]
}

export const places = raw as Place[]
export const jumlahProvinsi = new Set(places.map((p) => p.provinsi)).size

const PILIHAN = [
  'danau-toba', 'candi-borobudur', 'pulau-padar', 'kepulauan-derawan',
  'tana-toraja', 'kepulauan-banda', 'raja-ampat', 'gunung-bromo',
]
export const tempatPilihan = PILIHAN.flatMap((id) => places.find((p) => p.id === id) ?? [])

export const cariTempat = (q: string, daftar: Place[] = places) => {
  const kata = q.toLowerCase().trim().split(/\s+/).filter(Boolean)
  return daftar.filter((p) => {
    const teks = [p.nama, p.provinsi, p.wilayah, ...p.kategori].join(' ').toLowerCase()
    return kata.every((k) => teks.includes(k))
  })
}

export const tempatSerupa = (p: Place) => {
  const skor = (o: Place) => o.kategori.filter((k) => p.kategori.includes(k)).length * 2 + (o.wilayah === p.wilayah ? 1 : 0)
  return places
    .filter((o) => o.id !== p.id && skor(o) > 0)
    .sort((a, b) => skor(b) - skor(a))
    .slice(0, 3)
}

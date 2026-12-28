/** Mencatat posisi foto kartu yang diklik agar bisa "melebar" menjadi foto utama halaman detail. */
type Asal = { id: string; kotak: DOMRect; waktu: number }

let asal: Asal | null = null
const BERLAKU = 1500

export function catatAsal(id: string, el: HTMLElement) {
  asal = { id, kotak: el.getBoundingClientRect(), waktu: performance.now() }
}

export function ambilAsal(id?: string) {
  if (!asal || performance.now() - asal.waktu > BERLAKU) return null
  return !id || asal.id === id ? asal : null
}

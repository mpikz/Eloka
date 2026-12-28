export const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']

/** Membaca teks seperti "Oktober sampai November dan Maret sampai April"; rentang boleh melewati tahun baru. */
export function cocokBulan(waktuTerbaik: string, bulan: number) {
  return waktuTerbaik.split(' dan ').some((rentang) => {
    const [a, b = a] = rentang.split(' sampai ').map((n) => BULAN.indexOf(n.trim()))
    if (a < 0 || b < 0) return false
    return a <= b ? bulan >= a && bulan <= b : bulan >= a || bulan <= b
  })
}

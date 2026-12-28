// Mengunduh foto terpilih (scripts/pilihan.json) dan mengonversinya ke WebP.
// pilihan.json: { "<id>": [nomorCalon, ...] }, foto pertama menjadi foto utama.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const baca = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'))
const calon = baca('./calon-foto.json')
const pilihan = baca('./pilihan.json')
const places = baca('../src/data/places.json')
const dir = new URL('../public/foto/', import.meta.url)
mkdirSync(dir, { recursive: true })
const tunggu = (ms) => new Promise((r) => setTimeout(r, ms))

const hasil = {}
for (const [id, nomor] of Object.entries(pilihan)) {
  const nama = places.find((p) => p.id === id).nama
  for (const n of nomor) {
    const f = calon[id][n]
    const berkas = `${id}-${n}.webp`
    const tujuan = fileURLToPath(new URL(berkas, dir))
    if (!existsSync(tujuan)) {
    let res
    for (let coba = 0; coba < 5; coba++) {
      res = await fetch(f.unduh, { headers: { 'User-Agent': 'situs-wisata-build-script/1.0' } })
      if (res.status !== 429 && res.status !== 503) break
      await tunggu((Number(res.headers.get('retry-after')) || 30) * 1000)
    }
    if (!res.ok) { console.log('GAGAL', id, res.status); continue }
    await sharp(Buffer.from(await res.arrayBuffer())).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 76 }).toFile(tujuan)
    await tunggu(1500)
    }
    ;(hasil[id] ??= []).push({
      src: `/foto/${berkas}`,
      alt: `Foto ${nama}`,
      kredit: `${f.pembuat || 'Tanpa nama'}, ${f.lisensi}, Wikimedia Commons`,
      sumber: f.halaman,
    })
    console.log('ok', berkas)
  }
}
writeFileSync(new URL('./foto.json', import.meta.url), JSON.stringify(hasil, null, 2))

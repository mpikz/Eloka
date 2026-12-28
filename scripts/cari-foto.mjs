// Mendata calon foto berlisensi bebas dari kategori Wikimedia Commons (hanya metadata).
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const KATEGORI = {
  'danau-toba': ['Lake Toba', 'Samosir'], 'ngarai-sianok': ['Ngarai Sianok'], 'pulau-belitung': ['Tanjung Tinggi Beach', 'Beaches in Belitung', 'Belitung'],
  'gunung-bromo': ['Mount Bromo', 'Bromo Tengger Semeru National Park'], 'candi-borobudur': ['Borobudur', 'Exterior of Borobudur'], 'kawah-ijen': ['Kawah Ijen', 'Ijen'],
  'air-terjun-tumpak-sewu': ['Tumpak Sewu Waterfall', 'Tumpak Sewu'], 'broken-beach': ['Broken Beach', 'Nusa Penida'], 'pulau-padar': ['Padar Island', 'Padar'],
  'gunung-rinjani': ['Mount Rinjani', 'Segara Anak'], 'kepulauan-derawan': ['Derawan Islands', 'Derawan'], 'tanjung-puting': ['Tanjung Puting National Park'],
  'danau-labuan-cermin': ['Labuan Cermin Lake', 'Labuan Cermin'], bunaken: ['Bunaken', 'Bunaken National Park'], 'tana-toraja': ['Tongkonan', 'Tana Toraja Regency'],
  wakatobi: ['Wakatobi National Park', 'Wakatobi Regency'], 'pantai-ora': ['Ora Beach', 'Seram'], 'kepulauan-banda': ['Banda Islands', 'Banda Neira'],
  'pantai-ngurbloat': ['Ngurbloat Beach', 'Kai Islands'], 'raja-ampat': ['Raja Ampat Islands', 'Piaynemo'], 'danau-sentani': ['Lake Sentani'], 'lembah-baliem': ['Baliem Valley'],
}
const BEBAS = /^(cc0|cc by(-sa)? [\d.]+|public domain)/i
const bersih = (h = '') => h.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
const tunggu = (ms) => new Promise((r) => setTimeout(r, ms))
const berkas = new URL('./calon-foto.json', import.meta.url)
const hasil = existsSync(berkas) ? JSON.parse(readFileSync(berkas, 'utf8')) : {}

async function minta(params) {
  for (let coba = 0; coba < 5; coba++) {
    const url = new URL('https://commons.wikimedia.org/w/api.php')
    url.search = new URLSearchParams({ action: 'query', format: 'json', ...params })
    const res = await fetch(url, { headers: { 'User-Agent': 'situs-wisata-build-script/1.0' } })
    await tunggu(4000)
    if (res.ok) return res.json()
    await tunggu((Number(res.headers.get('retry-after')) || 30) * 1000)
  }
  return null
}

for (const [id, daftar] of Object.entries(KATEGORI)) {
  for (const kat of daftar) {
    if ((hasil[id]?.length ?? 0) >= 4) break
    const json = await minta({
      generator: 'categorymembers', gcmtitle: `Category:${kat}`, gcmtype: 'file', gcmlimit: '25',
      prop: 'imageinfo', iiprop: 'url|size|extmetadata|mime', iiurlwidth: '1920',
    })
    const baru = Object.values(json?.query?.pages ?? {}).flatMap((x) => {
      const i = x.imageinfo?.[0]
      const lisensi = bersih(i?.extmetadata?.LicenseShortName?.value)
      if (!i || i.mime !== 'image/jpeg' || !BEBAS.test(lisensi) || i.width < 1400 || i.width / i.height < 1.2) return []
      return [{ judul: x.title, lisensi, pembuat: bersih(i.extmetadata.Artist?.value).slice(0, 60), ket: bersih(i.extmetadata.ImageDescription?.value).slice(0, 100), unduh: i.thumburl, halaman: i.descriptionurl }]
    })
    hasil[id] = [...(hasil[id] ?? []), ...baru.filter((b) => !hasil[id]?.some((h) => h.judul === b.judul))].slice(0, 10)
    writeFileSync(berkas, JSON.stringify(hasil, null, 1))
    console.log(id, '|', kat, '|', baru.length)
  }
}
console.log('SELESAI')
for (const [id, l] of Object.entries(hasil)) {
  console.log(`\n## ${id} (${l.length})`)
  l.forEach((f, n) => console.log(` ${n} ${f.judul.slice(5, 70)} | ${f.ket.slice(0, 50)}`))
}

// Calon tambahan: foto yang dipakai artikel Wikipedia dan kategori alternatif.
import { readFileSync, writeFileSync } from 'node:fs'
const berkas = new URL('./calon-foto.json', import.meta.url)
const hasil = JSON.parse(readFileSync(berkas, 'utf8'))
const tunggu = (ms) => new Promise((r) => setTimeout(r, ms))
const bersih = (h = '') => h.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
const BEBAS = /^(cc0|cc by(-sa)? [\d.]+|public domain)/i

async function minta(host, params) {
  for (let c = 0; c < 4; c++) {
    const url = new URL(`https://${host}/w/api.php`)
    url.search = new URLSearchParams({ action: 'query', format: 'json', ...params })
    const res = await fetch(url, { headers: { 'User-Agent': 'situs-wisata-build-script/1.0' } })
    await tunggu(3000)
    if (res.ok) return res.json()
    await tunggu((Number(res.headers.get('retry-after')) || 30) * 1000)
  }
  return null
}
const info = { prop: 'imageinfo', iiprop: 'url|size|extmetadata|mime', iiurlwidth: '1920' }
function olah(json) {
  return Object.values(json?.query?.pages ?? {}).flatMap((x) => {
    const i = x.imageinfo?.[0]
    const lisensi = bersih(i?.extmetadata?.LicenseShortName?.value)
    if (!i || i.mime !== 'image/jpeg' || !BEBAS.test(lisensi) || i.width < 1200 || i.width / i.height < 1.2) return []
    return [{ judul: x.title, lisensi, pembuat: bersih(i.extmetadata.Artist?.value).slice(0, 60), ket: bersih(i.extmetadata.ImageDescription?.value).slice(0, 100), unduh: i.thumburl, halaman: i.descriptionurl }]
  })
}

const SUMBER = {
  'candi-borobudur': { wiki: [['en', 'Borobudur']], kat: ['Views of Borobudur'] },
  'raja-ampat': { wiki: [['en', 'Raja Ampat Islands'], ['id', 'Kepulauan Raja Ampat']], kat: ['Wayag', 'Raja Ampat Regency'] },
  'broken-beach': { wiki: [['en', 'Nusa Penida'], ['id', 'Nusa Penida']], kat: ['Pasih Uug', 'Angel\'s Billabong'] },
  'pantai-ora': { wiki: [['id', 'Pantai Ora'], ['id', 'Sawai, Seram Utara, Maluku Tengah']], kat: ['Sawai'] },
  'pantai-ngurbloat': { wiki: [['id', 'Pantai Ngurbloat'], ['id', 'Kepulauan Kai']], kat: ['Kei Kecil', 'Pantai Pasir Panjang'] },
  'danau-labuan-cermin': { wiki: [['id', 'Danau Labuan Cermin']], kat: ['Biduk-Biduk'] },
}
for (const [id, s] of Object.entries(SUMBER)) {
  const baru = []
  for (const [bahasa, judul] of s.wiki) {
    const a = await minta(`${bahasa}.wikipedia.org`, { titles: judul, prop: 'images', imlimit: '50', redirects: '1' })
    const nama = Object.values(a?.query?.pages ?? {}).flatMap((p) => p.images ?? []).map((i) => i.title.replace(/^[^:]+:/, 'File:')).filter((t) => /\.jpe?g$/i.test(t)).slice(0, 20)
    if (nama.length) baru.push(...olah(await minta('commons.wikimedia.org', { titles: nama.join('|'), ...info })))
  }
  for (const kat of s.kat) baru.push(...olah(await minta('commons.wikimedia.org', { generator: 'categorymembers', gcmtitle: `Category:${kat}`, gcmtype: 'file', gcmlimit: '20', ...info })))
  const lama = hasil[id] ?? []
  hasil[id] = [...lama, ...baru.filter((b, n) => !lama.some((l) => l.judul === b.judul) && baru.findIndex((x) => x.judul === b.judul) === n)]
  writeFileSync(berkas, JSON.stringify(hasil, null, 1))
  console.log(`## ${id}`)
  hasil[id].slice(lama.length).forEach((f, n) => console.log(lama.length + n, f.judul.slice(5, 60), '|', f.ket.slice(0, 60)))
}

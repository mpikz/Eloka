<p align="center">
  <img src="public/logo.webp" alt="Eloka" width="360" />
</p>

<p align="center">
  Temukan dan jelajahi tempat-tempat indah di Indonesia.
</p>

<p align="center">
  <a href="https://eloka-id.vercel.app"><strong>Buka situsnya »</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Vercel-live-000000?logo=vercel" alt="Vercel" />
</p>

<p align="center">
  <a href="https://eloka-id.vercel.app"><img src="docs/beranda.webp" alt="Beranda Eloka" width="100%" /></a>
</p>

## Tentang

Eloka adalah situs responsif berbahasa Indonesia berisi 54 tempat di 7 wilayah: pantai, gunung, danau, air terjun, wisata bawah laut, budaya, serta hutan dan lembah. Semua data disimpan dalam JSON lokal, tanpa backend dan tanpa login.

## Tampilan

| Jelajahi | Detail tempat |
| :---: | :---: |
| ![Halaman Jelajahi dengan pencarian dan filter kategori](docs/jelajahi.webp) | ![Halaman detail Air Terjun Sipiso-piso](docs/detail.webp) |

**Peta**

![Peta Indonesia dengan penanda 54 tempat](docs/peta.webp)

**Footer beranimasi**

![Footer berisi logo Eloka, pesawat, gunung, laut, dan kapal pinisi](docs/footer.webp)

## Fitur

- **Jelajahi:** pencarian, filter kategori dan wilayah, serta pengurutan.
- **Detail tempat:** galeri foto, aktivitas, tips, akses, peta, tautan Google Maps, dan tombol bagikan.
- **Peta:** semua tempat di peta OpenStreetMap, dengan urutan "Terdekat dari saya".
- **Favorit:** simpan tempat, lalu susun rencana perjalanan per hari dengan garis rute di peta.
- **Cocok bulan ini:** saran tempat berdasarkan bulan.
- **Animasi:** GSAP dan React Bits, dengan dukungan `prefers-reduced-motion`.

## Teknologi

| Bagian | Pilihan |
| --- | --- |
| Framework | React 19, TypeScript, Vite |
| Routing | React Router 7 |
| Tampilan | Tailwind CSS 4, shadcn/ui |
| Animasi | GSAP, Motion, React Bits |
| Peta | Leaflet, React Leaflet, OpenStreetMap |
| Hosting | Vercel |

## Menjalankan secara lokal

Butuh [Node.js](https://nodejs.org) 20.19 atau lebih baru.

```bash
npm install
npm run dev
```

Situs terbuka di `http://localhost:5173`.

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Server pengembangan |
| `npm run build` | Cek tipe dan build produksi ke `dist/` |
| `npm run preview` | Melihat hasil build |
| `npm run lint` | Memeriksa kode |

## Struktur

```
public/foto/     foto tempat (WebP)
scripts/         sumber data dan alat pengolah foto
src/components/  komponen antarmuka
src/pages/       halaman
src/data/        places.json (hasil generate)
src/lib, hooks/  logika bersama
```

## Mengubah data

`src/data/places.json` dibuat otomatis, jadi jangan diedit langsung. Ubah `scripts/buat-data.mjs`, `scripts/tempat-tambahan.mjs`, atau `scripts/foto.json`, lalu jalankan:

```bash
node scripts/buat-data.mjs
```

## Catatan data

Informasi waktu terbaik, akses, tips, dan koordinat **belum diverifikasi** ke sumber resmi. Periksa ke pengelola setempat sebelum berangkat.

## Kredit

- Foto berasal dari kontributor dengan lisensi bebas. Nama pembuat, lisensi, dan sumber tiap foto ada di halaman [Kredit foto](https://eloka-id.vercel.app/kredit) dan di `scripts/foto.json`. Foto tetap mengikuti lisensi masing-masing.
- Peta © kontributor [OpenStreetMap](https://www.openstreetmap.org/copyright).
- Sebagian komponen animasi berasal dari [React Bits](https://reactbits.dev).

import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect } from 'react'
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from 'react-leaflet'
import { Link } from 'react-router-dom'
import type { Place } from '@/lib/data'

export type Rute = { nomor: number; warna: string; tempat: Place[] }

const titik = (p: Place): [number, number] => [p.koordinat.lat, p.koordinat.lng]

const ikon = (teks: number, warna: string) =>
  L.divIcon({ className: 'nomor-pin', html: `<span style="background:${warna}">${teks}</span>`, iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -16] })

function Pas({ rute }: { rute: Rute[] }) {
  const peta = useMap()
  const semua = rute.flatMap((r) => r.tempat)
  const kunci = semua.map((p) => p.id).join()

  useEffect(() => {
    if (!semua.length) return
    const batas = L.latLngBounds(semua.map(titik))
    const arahkan = (animate: boolean) => {
      peta.invalidateSize()
      peta.flyToBounds(batas, { padding: [50, 50], maxZoom: 8, animate, duration: 1 })
    }
    arahkan(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    const ro = new ResizeObserver(() => arahkan(false))
    ro.observe(peta.getContainer())
    return () => ro.disconnect()
  }, [peta, kunci])

  return null
}

export default function PetaRute({ rute }: { rute: Rute[] }) {
  return (
    <MapContainer center={[-2.5, 118]} zoom={4} minZoom={3} zoomSnap={0.25} className="z-0 size-full">
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; kontributor <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      <Pas rute={rute} />
      {rute.map((r) => (
        <Polyline key={r.nomor} positions={r.tempat.map(titik)} pathOptions={{ color: r.warna, weight: 4, dashArray: '10 10', className: 'garis-rute' }} />
      ))}
      {rute.flatMap((r) =>
        r.tempat.map((p, i) => (
          <Marker key={p.id} position={titik(p)} icon={ikon(i + 1, r.warna)} title={`Hari ${r.nomor}: ${p.nama}`} alt={p.nama}>
            <Popup>
              <strong className="block">{p.nama}</strong>
              <span className="block">Hari {r.nomor}, tujuan ke-{i + 1}</span>
              <Link to={`/tempat/${p.id}`} className="mt-1 inline-block underline">Lihat detail</Link>
            </Popup>
          </Marker>
        )),
      )}
    </MapContainer>
  )
}

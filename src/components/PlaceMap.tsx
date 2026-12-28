import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect, useRef } from 'react'
import { CircleMarker, MapContainer, Marker, Popup, TileLayer, Tooltip, useMap } from 'react-leaflet'
import { Link } from 'react-router-dom'
import { PlaceImage } from '@/components/PlaceImage'
import { places, type Place } from '@/lib/data'
import { cn } from '@/lib/utils'

const buatPin = (kelas: string) => L.divIcon({ className: kelas, html: '<span></span>', iconSize: [24, 24], iconAnchor: [12, 24], popupAnchor: [0, -24] })
const pin = buatPin('pin')
const pinAktif = buatPin('pin pin-aktif')

const INDONESIA: [number, number][] = [[-9.5, 96], [4.5, 141]]

/** Mengarahkan peta ke tempat terpilih, atau ke semua pin yang sedang tampil. */
function Arahkan({ daftar, pilih, marker }: { daftar: Place[]; pilih?: string; marker: Map<string, L.Marker> }) {
  const peta = useMap()
  const kunci = daftar.map((p) => p.id).join()
  const pertama = useRef(true)

  useEffect(() => {
    const gerak = !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !pertama.current
    const titik = daftar.map((p): [number, number] => [p.koordinat.lat, p.koordinat.lng])
    const semua = L.latLngBounds(titik.length && titik.length < places.length ? titik : INDONESIA)
    const arahkan = (animate: boolean) => {
      peta.invalidateSize()
      peta.flyToBounds(semua, { padding: [40, 40], maxZoom: 8, animate, duration: 1 })
    }

    const terpilih = daftar.find((p) => p.id === pilih)
    if (terpilih) {
      const tujuan: [number, number] = [terpilih.koordinat.lat, terpilih.koordinat.lng]
      const buka = () => marker.get(terpilih.id)?.openPopup()
      if (gerak) {
        peta.once('moveend', buka)
        peta.flyTo(tujuan, 9, { duration: 1.2 })
      } else {
        peta.setView(tujuan, 9)
        buka()
      }
      return () => void peta.off('moveend', buka)
    }

    peta.closePopup()
    arahkan(gerak)
    pertama.current = false
    // ukuran peta bisa berubah setelah animasi pindah halaman atau putar layar
    const ro = new ResizeObserver(() => arahkan(false))
    ro.observe(peta.getContainer())
    return () => ro.disconnect()
  }, [peta, kunci, pilih])

  return null
}

type Props = { daftar: Place[]; tunggal?: boolean; className?: string; pilih?: string; onPilih?: (id: string) => void; saya?: { lat: number; lng: number } }

/** Satu tempat: peta lokasi. Banyak tempat: peta seluruh Indonesia dengan popup. */
export default function PlaceMap({ daftar, tunggal, className, pilih, onPilih, saya }: Props) {
  const marker = useRef(new Map<string, L.Marker>()).current
  const awal = tunggal && daftar[0]
  return (
    <MapContainer
      {...(awal
        ? { center: [awal.koordinat.lat, awal.koordinat.lng] as [number, number], zoom: 9 }
        : { bounds: INDONESIA, minZoom: 3, zoomSnap: 0.25, maxBounds: [[-30, 70], [25, 165]] as [number, number][] })}
      scrollWheelZoom={!tunggal}
      className={cn('z-0 size-full rounded-lg', className)}
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; kontributor <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      {!tunggal && <Arahkan daftar={daftar} pilih={pilih} marker={marker} />}
      {saya && (
        <CircleMarker center={[saya.lat, saya.lng]} radius={9} pathOptions={{ color: '#fff', weight: 3, fillColor: '#d23b3b', fillOpacity: 1 }}>
          <Tooltip>Lokasi Anda</Tooltip>
        </CircleMarker>
      )}
      {daftar.map((p) => (
        <Marker
          key={p.id}
          ref={(m) => void (m ? marker.set(p.id, m) : marker.delete(p.id))}
          position={[p.koordinat.lat, p.koordinat.lng]}
          icon={p.id === pilih ? pinAktif : pin}
          zIndexOffset={p.id === pilih ? 1000 : 0}
          title={p.nama}
          alt={p.nama}
          eventHandlers={{ click: () => onPilih?.(p.id) }}
        >
          {!tunggal && (
            <Popup minWidth={200} maxWidth={220}>
              <div className="mb-2 h-28 overflow-hidden rounded-lg">
                <PlaceImage place={p} />
              </div>
              <strong className="block">{p.nama}</strong>
              <span className="block">{p.provinsi}</span>
              <Link to={`/tempat/${p.id}`} className="mt-2 inline-block underline">Lihat detail</Link>
            </Popup>
          )}
        </Marker>
      ))}
    </MapContainer>
  )
}

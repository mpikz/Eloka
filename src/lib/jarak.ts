export type Titik = { lat: number; lng: number }

/** Jarak garis lurus (haversine) dalam km. */
export function jarak(a: Titik, b: Titik) {
  const rad = (d: number) => (d * Math.PI) / 180
  const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2
  return 12742 * Math.asin(Math.sqrt(h))
}

export const tulisKm = (km: number) => `± ${Math.round(km).toLocaleString('id')} km`

import { Droplets, Fish, Landmark, Mountain, Sailboat, Trees, Waves, type LucideIcon } from 'lucide-react'
import type { KATEGORI } from '@/lib/data'

export const IKON: Record<(typeof KATEGORI)[number], LucideIcon> = {
  Pantai: Waves,
  Gunung: Mountain,
  Danau: Sailboat,
  'Air Terjun': Droplets,
  'Bawah Laut': Fish,
  Budaya: Landmark,
  'Hutan dan Lembah': Trees,
}

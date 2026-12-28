import { useCallback, useSyncExternalStore } from 'react'
import { toast } from 'sonner'

const KEY = 'eloka:favorit'
const listeners = new Set<() => void>()

const baca = () => {
  try {
    return localStorage.getItem(KEY) ?? '[]'
  } catch {
    return '[]'
  }
}

const urai = (teks: string): string[] => {
  try {
    const data: unknown = JSON.parse(teks)
    return Array.isArray(data) ? data.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}

const langganan = (fn: () => void) => {
  listeners.add(fn)
  window.addEventListener('storage', fn)
  return () => {
    listeners.delete(fn)
    window.removeEventListener('storage', fn)
  }
}

export function useFavorites() {
  const ids = urai(useSyncExternalStore(langganan, baca))

  const toggle = useCallback((id: string, nama: string) => {
    const sekarang = urai(baca())
    const ada = sekarang.includes(id)
    try {
      localStorage.setItem(KEY, JSON.stringify(ada ? sekarang.filter((x) => x !== id) : [...sekarang, id]))
    } catch {
      toast('Favorit tidak bisa disimpan di browser ini')
      return
    }
    listeners.forEach((fn) => fn())
    toast(ada ? 'Dihapus dari Favorit' : 'Disimpan ke Favorit', { description: nama })
  }, [])

  return { ids, toggle }
}

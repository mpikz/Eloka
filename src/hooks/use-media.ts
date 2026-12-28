import { useCallback, useSyncExternalStore } from 'react'

export function useMedia(query: string) {
  const langganan = useCallback(
    (fn: () => void) => {
      const m = window.matchMedia(query)
      m.addEventListener('change', fn)
      return () => m.removeEventListener('change', fn)
    },
    [query],
  )
  return useSyncExternalStore(langganan, () => window.matchMedia(query).matches)
}

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')

import { useEffect, useEffectEvent } from 'react'

export const AUTO_REFRESH_MS = 60_000

export function useAutoRefresh(enabled: boolean, loading: boolean, refresh: () => void) {
  const onRefresh = useEffectEvent(refresh)

  useEffect(() => {
    if (!enabled || loading) return
    let requested = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const request = () => {
      if (requested || document.visibilityState !== 'visible' || !navigator.onLine) return
      requested = true
      clearTimeout(timer)
      onRefresh()
    }
    const visibility = () => {
      if (document.visibilityState === 'visible') request()
      else clearTimeout(timer)
    }
    if (document.visibilityState === 'visible' && navigator.onLine)
      timer = setTimeout(request, AUTO_REFRESH_MS)
    document.addEventListener('visibilitychange', visibility)
    window.addEventListener('focus', request)
    window.addEventListener('online', request)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', visibility)
      window.removeEventListener('focus', request)
      window.removeEventListener('online', request)
    }
  }, [enabled, loading])
}

import { useEffect, useReducer, useState } from 'react'
import type { Analytics, Period } from '../types/analytics'
import { AnalyticsError, loadAnalytics } from '../services/analytics'

interface QueryState {
  data: Analytics | null
  loading: boolean
  error: AnalyticsError | null
  key: string
  userId: string | null
}
export function useAnalytics(period: Period, userId: string | null) {
  const [revision, refresh] = useReducer((n) => n + 1, 0)
  const key = `${period.start}/${period.end}`
  const [state, setState] = useState<QueryState>({
    data: null,
    loading: false,
    error: null,
    key,
    userId,
  })
  useEffect(() => {
    const abort = new AbortController()
    if (!userId) {
      setState({ data: null, loading: false, error: null, key, userId })
      return
    }
    setState((previous) => ({
      data: previous.key === key && previous.userId === userId ? previous.data : null,
      key,
      userId,
      loading: true,
      error: null,
    }))
    loadAnalytics(period, abort.signal)
      .then((data) => {
        if (!abort.signal.aborted) setState({ data, key, userId, loading: false, error: null })
      })
      .catch((error: unknown) => {
        if (!abort.signal.aborted)
          setState((previous) => ({
            ...previous,
            loading: false,
            error:
              error instanceof AnalyticsError
                ? error
                : new AnalyticsError(
                    'connection',
                    'A comunicação foi interrompida. Tente novamente.',
                  ),
          }))
      })
    return () => abort.abort()
  }, [period, key, userId, revision])
  // Não renderizar dados de outro filtro ou de uma sessão encerrada sequer por um frame.
  return {
    ...(state.key === key && state.userId === userId
      ? state
      : { data: null, error: null, loading: !!userId }),
    refresh,
  }
}

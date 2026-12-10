import { act, cleanup, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AUTO_REFRESH_MS, useAutoRefresh } from '../src/hooks/useAutoRefresh'

let visibility: DocumentVisibilityState
let online: boolean

beforeEach(() => {
  vi.useFakeTimers()
  visibility = 'visible'
  online = true
  vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visibility)
  vi.spyOn(navigator, 'onLine', 'get').mockImplementation(() => online)
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('atualização automática sem sobreposição', () => {
  it('aguarda um minuto e só agenda outra consulta após a anterior terminar', () => {
    const refresh = vi.fn()
    const { rerender } = renderHook(({ loading }) => useAutoRefresh(true, loading, refresh), {
      initialProps: { loading: false },
    })
    act(() => vi.advanceTimersByTime(AUTO_REFRESH_MS - 1))
    expect(refresh).not.toHaveBeenCalled()
    act(() => vi.advanceTimersByTime(1))
    expect(refresh).toHaveBeenCalledTimes(1)
    act(() => {
      window.dispatchEvent(new Event('focus'))
      document.dispatchEvent(new Event('visibilitychange'))
      vi.advanceTimersByTime(AUTO_REFRESH_MS * 2)
    })
    expect(refresh).toHaveBeenCalledTimes(1)
    rerender({ loading: true })
    act(() => vi.advanceTimersByTime(AUTO_REFRESH_MS * 2))
    expect(refresh).toHaveBeenCalledTimes(1)
    rerender({ loading: false })
    act(() => vi.advanceTimersByTime(AUTO_REFRESH_MS))
    expect(refresh).toHaveBeenCalledTimes(2)
  })

  it('pausa na aba oculta e consulta ao voltar, sem duplicar foco e visibilidade', () => {
    const refresh = vi.fn()
    renderHook(() => useAutoRefresh(true, false, refresh))
    act(() => {
      visibility = 'hidden'
      document.dispatchEvent(new Event('visibilitychange'))
      vi.advanceTimersByTime(AUTO_REFRESH_MS * 3)
      window.dispatchEvent(new Event('focus'))
    })
    expect(refresh).not.toHaveBeenCalled()
    act(() => {
      visibility = 'visible'
      document.dispatchEvent(new Event('visibilitychange'))
      window.dispatchEvent(new Event('focus'))
    })
    expect(refresh).toHaveBeenCalledTimes(1)
  })

  it('não consulta offline e tenta ao recuperar a conexão', () => {
    const refresh = vi.fn()
    online = false
    renderHook(() => useAutoRefresh(true, false, refresh))
    act(() => vi.advanceTimersByTime(AUTO_REFRESH_MS * 2))
    expect(refresh).not.toHaveBeenCalled()
    act(() => {
      online = true
      window.dispatchEvent(new Event('online'))
    })
    expect(refresh).toHaveBeenCalledTimes(1)
  })

  it('desativa timer e listeners ao sair, em configurações ou ao desmontar', () => {
    const refresh = vi.fn()
    const { rerender, unmount } = renderHook(
      ({ enabled }) => useAutoRefresh(enabled, false, refresh),
      { initialProps: { enabled: true } },
    )
    rerender({ enabled: false })
    act(() => {
      vi.advanceTimersByTime(AUTO_REFRESH_MS * 2)
      window.dispatchEvent(new Event('focus'))
      window.dispatchEvent(new Event('online'))
    })
    expect(refresh).not.toHaveBeenCalled()
    rerender({ enabled: true })
    unmount()
    act(() => {
      vi.advanceTimersByTime(AUTO_REFRESH_MS)
      document.dispatchEvent(new Event('visibilitychange'))
    })
    expect(refresh).not.toHaveBeenCalled()
  })

  it('usa o callback mais recente sem reiniciar o prazo do timer', () => {
    const first = vi.fn()
    const latest = vi.fn()
    const { rerender } = renderHook(({ refresh }) => useAutoRefresh(true, false, refresh), {
      initialProps: { refresh: first },
    })
    act(() => vi.advanceTimersByTime(AUTO_REFRESH_MS / 2))
    rerender({ refresh: latest })
    act(() => vi.advanceTimersByTime(AUTO_REFRESH_MS / 2))
    expect(first).not.toHaveBeenCalled()
    expect(latest).toHaveBeenCalledTimes(1)
  })
})

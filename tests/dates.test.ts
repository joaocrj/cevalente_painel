import { describe, expect, it } from 'vitest'
import { getPeriod, isValidDay, localDate, midnight } from '../src/utils/dates'

describe('períodos em São Paulo', () => {
  const now = new Date('2026-12-10T12:00:00Z')
  it('usa a data civil e não a data UTC', () =>
    expect(localDate('2026-12-10T02:30:00Z')).toBe('2026-12-09'))
  it('inclui sete dias civis com limite final exclusivo', () => {
    const period = getPeriod('7d', now)
    expect(period.start).toBe('2026-12-04T03:00:00.000Z')
    expect(period.end).toBe('2026-12-11T03:00:00.000Z')
    expect(period.previous).toEqual({ start: '2026-11-27T03:00:00.000Z', end: period.start })
  })
  it('trata a virada do ano no mês anterior', () => {
    const period = getPeriod('last-month', new Date('2026-01-10T12:00:00Z'))
    expect(period.start).toBe('2025-12-01T03:00:00.000Z')
    expect(period.end).toBe('2026-01-01T03:00:00.000Z')
  })
  it('trata dias bissextos e horário de verão histórico', () => {
    expect(isValidDay('2024-02-29')).toBe(true)
    expect(isValidDay('2025-02-29')).toBe(false)
    expect(midnight('2018-11-04')).toBe('2018-11-04T03:00:00.000Z')
  })
  it.each([
    { start: '2026-12-10', end: '2026-12-09' },
    { start: '2026-12-09', end: '2026-12-11' },
    { start: '2025-01-01', end: '2026-12-09' },
    { start: 'invalid', end: '2026-12-09' },
  ])('rejeita intervalos inválidos ou excessivos: %j', (custom) =>
    expect(() => getPeriod('custom', now, custom)).toThrow(),
  )
})

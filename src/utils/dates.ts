import type { DateRange, Period, PeriodKey } from '../types/analytics'

export const TIME_ZONE = 'America/Sao_Paulo'
export const periodOptions: { key: PeriodKey; label: string }[] = [
  { key: 'today', label: 'Hoje' },
  { key: 'yesterday', label: 'Ontem' },
  { key: '7d', label: 'Últimos 7 dias' },
  { key: '14d', label: 'Últimos 14 dias' },
  { key: '30d', label: 'Últimos 30 dias' },
  { key: '90d', label: 'Últimos 90 dias' },
  { key: 'month', label: 'Este mês' },
  { key: 'last-month', label: 'Mês anterior' },
  { key: 'custom', label: 'Período personalizado' },
]

export function localDate(date: Date | string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date(date))
  const part = (type: string) => parts.find((p) => p.type === type)?.value
  return `${part('year')}-${part('month')}-${part('day')}`
}

export function shiftDay(day: string, amount: number): string {
  const date = new Date(`${day}T12:00:00Z`)
  date.setUTCDate(date.getUTCDate() + amount)
  return date.toISOString().slice(0, 10)
}

// Converte meia-noite civil usando as regras IANA, inclusive em datas históricas.
export function midnight(day: string): string {
  const target = Date.parse(`${day}T00:00:00Z`)
  let instant = target
  const candidates: number[] = []
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  })
  for (let attempt = 0; attempt < 4; attempt++) {
    const parts = formatter.formatToParts(instant)
    const p = (type: string) => parts.find((part) => part.type === type)!.value
    const wall = Date.parse(
      `${p('year')}-${p('month')}-${p('day')}T${p('hour')}:${p('minute')}:${p('second')}Z`,
    )
    const correction = target - wall
    candidates.push(instant)
    instant += correction
    if (correction === 0) break
  }
  // Em início de horário de verão a meia-noite pode não existir.
  // Escolher o primeiro instante civil daquele dia, em vez do dia anterior.
  if (localDate(new Date(instant)) !== day) {
    const next = candidates
      .filter((candidate) => localDate(new Date(candidate)) === day)
      .sort((a, b) => a - b)[0]
    if (next === undefined)
      throw new Error('Não foi possível determinar o início do dia selecionado.')
    instant = next
  }
  return new Date(instant).toISOString()
}

export function isValidDay(day: string): boolean {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(day) &&
    Number.isFinite(Date.parse(`${day}T12:00:00Z`)) &&
    new Date(`${day}T12:00:00Z`).toISOString().slice(0, 10) === day
  )
}

export function getPeriod(key: PeriodKey, now = new Date(), custom?: DateRange): Period {
  const today = localDate(now)
  let start = today
  let lastDay = today
  const monthStart = `${today.slice(0, 7)}-01`
  if (key === 'yesterday') start = lastDay = shiftDay(today, -1)
  else if (key.endsWith('d')) start = shiftDay(today, -(Number.parseInt(key) - 1))
  else if (key === 'month') start = monthStart
  else if (key === 'last-month') {
    lastDay = shiftDay(monthStart, -1)
    start = `${lastDay.slice(0, 7)}-01`
  } else if (key === 'custom') {
    if (!custom || !isValidDay(custom.start) || !isValidDay(custom.end))
      throw new Error('Informe duas datas válidas.')
    start = custom.start
    lastDay = custom.end
  }
  if (start > lastDay || lastDay > today || start < '2000-01-01')
    throw new Error('Selecione um período válido até hoje.')
  const days =
    Math.round((Date.parse(`${lastDay}T12:00:00Z`) - Date.parse(`${start}T12:00:00Z`)) / 86400000) +
    1
  if (days > 366) throw new Error('Selecione um intervalo de até 366 dias.')
  return {
    start: midnight(start),
    end: midnight(shiftDay(lastDay, 1)),
    days,
    previous: { start: midnight(shiftDay(start, -days)), end: midnight(start) },
    label: periodOptions.find((p) => p.key === key)!.label,
  }
}

export const formatNumber = (value: number, maximumFractionDigits = 0) =>
  new Intl.NumberFormat('pt-BR', { maximumFractionDigits }).format(value)
export const formatDay = (date: string) =>
  new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', timeZone: TIME_ZONE }).format(
    new Date(date.includes('T') ? date : `${date}T12:00:00Z`),
  )
export const formatDateTime = (date: string) =>
  new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: TIME_ZONE,
  }).format(new Date(date))
export function rangeLabel(period: DateRange): string {
  return `${formatDay(period.start)} — ${formatDay(new Date(Date.parse(period.end) - 1).toISOString())}`
}

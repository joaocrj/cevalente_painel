import { useState } from 'react'
import { CalendarDays, Pencil } from 'lucide-react'
import type { DateRange, PeriodKey } from '../../types/analytics'
import { getPeriod, localDate, periodOptions } from '../../utils/dates'

export function PeriodFilter({
  value,
  custom,
  onChange,
}: {
  value: PeriodKey
  custom?: DateRange
  onChange: (key: PeriodKey, custom?: DateRange) => void
}) {
  const today = localDate(new Date())
  const [showCustom, setShowCustom] = useState(false)
  const [draft, setDraft] = useState<DateRange>({ start: today, end: today })
  const [error, setError] = useState('')
  return (
    <div className="period-filter">
      <div className="select-wrap">
        <CalendarDays size={16} aria-hidden="true" />
        <select
          aria-label="Período de análise"
          value={showCustom ? 'custom' : value}
          onChange={(event) => {
            const key = event.target.value as PeriodKey
            setShowCustom(key === 'custom')
            setError('')
            if (key !== 'custom') onChange(key)
          }}
        >
          {periodOptions.map((option) => (
            <option key={option.key} value={option.key}>
              {option.label}
            </option>
          ))}
        </select>
        {value === 'custom' && !showCustom && (
          <button
            type="button"
            className="icon-button edit-period"
            aria-label="Editar período personalizado"
            onClick={() => {
              if (custom) setDraft(custom)
              setShowCustom(true)
            }}
          >
            <Pencil size={14} />
          </button>
        )}
      </div>
      {showCustom && (
        <form
          className="custom-period"
          onSubmit={(event) => {
            event.preventDefault()
            try {
              getPeriod('custom', new Date(), draft)
              onChange('custom', draft)
              setShowCustom(false)
              setError('')
            } catch (error) {
              setError(error instanceof Error ? error.message : 'Verifique as datas.')
            }
          }}
        >
          <label>
            De
            <input
              type="date"
              required
              value={draft.start}
              max={today}
              onChange={(event) => setDraft({ ...draft, start: event.target.value })}
            />
          </label>
          <label>
            Até
            <input
              type="date"
              required
              value={draft.end}
              min={draft.start}
              max={today}
              onChange={(event) => setDraft({ ...draft, end: event.target.value })}
            />
          </label>
          <div className="custom-actions">
            <button type="button" className="button secondary" onClick={() => setShowCustom(false)}>
              Cancelar
            </button>
            <button className="button primary" type="submit">
              Aplicar período
            </button>
          </div>
          {error && (
            <p role="alert" className="form-error">
              {error}
            </p>
          )}
        </form>
      )}
    </div>
  )
}

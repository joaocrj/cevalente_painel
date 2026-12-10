import { Info as InfoIcon } from 'lucide-react'
export function Info({ text }: { text: string }) {
  return (
    <span className="info-wrap">
      <button type="button" className="info-trigger" aria-label={text}>
        <InfoIcon size={14} aria-hidden="true" />
      </button>
      <span className="info-tooltip" role="tooltip">
        {text}
      </span>
    </span>
  )
}

import { Check, Minus, Plus } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'

export function Tile({ title, span = 12, className = '', children }: { title?: string; span?: number; className?: string; children: ReactNode }) {
  return (
    <section className={`tile span-${span} ${className}`}>
      {title && <h2>{title}</h2>}
      {children}
    </section>
  )
}

export interface ChoiceItem<T extends string> {
  id: T
  name: string
  blurb?: string
  figure?: string
  art?: ReactNode
}

/** A group of cards that behaves as a radio group: arrow keys, one tab stop, a checked state. */
export function Choice<T extends string>({ label, items, value, onChange, min = 150, compact = false, snug = false }: {
  label: string
  items: readonly ChoiceItem<T>[]
  value: T
  onChange: (id: T) => void
  min?: number
  compact?: boolean
  /** Short labels, so four cards fit side by side in half a page. */
  snug?: boolean
}) {
  const name = useId()
  return (
    <div className="choice-box"><div role="radiogroup" aria-label={label} className={`choice ${compact ? 'compact' : ''} ${items.length === 4 ? 'four' : ''} ${snug ? 'snug' : ''}`} style={{ '--min': `${min}px` } as React.CSSProperties}>
      {items.map((item) => (
        <label key={item.id} className="option">
          <input type="radio" name={name} checked={item.id === value} onChange={() => onChange(item.id)} />
          <span className="tick" aria-hidden="true"><Check size={13} strokeWidth={3} /></span>
          {item.art && <span className="art" aria-hidden="true">{item.art}</span>}
          <span className="name">{item.name}</span>
          {item.blurb && <span className="blurb">{item.blurb}</span>}
          {item.figure && <span className="figure">{item.figure}</span>}
        </label>
      ))}
    </div></div>
  )
}

export function Stepper({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" aria-label={`${label}: one less`} disabled={value <= min} onClick={() => onChange(value - 1)}><Minus size={18} /></button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label={`${label}: one more`} disabled={value >= max} onClick={() => onChange(value + 1)}><Plus size={18} /></button>
    </div>
  )
}

export function Slider({ label, value, min, max, step = 1, text, onChange }: {
  label: string; value: number; min: number; max: number; step?: number; text?: string; onChange: (n: number) => void
}) {
  const at = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100))
  return (
    <input
      type="range" aria-label={label} aria-valuetext={text} min={min} max={max} step={step} value={value}
      style={{ '--at': `${at}%` } as React.CSSProperties}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  )
}

/** Free typing, with the number sent up as soon as it parses. */
export function NumberField({ label, value, format, parse, prefix, suffix, onChange }: {
  label: string
  value: number
  format: (n: number) => string
  parse: (text: string) => number
  prefix?: string
  suffix?: string
  onChange: (n: number) => void
}) {
  const [draft, setDraft] = useState<string | null>(null)
  return (
    <label className="number-field">
      {prefix && <span>{prefix}</span>}
      <input
        type="text" inputMode="decimal" aria-label={label} autoComplete="off"
        value={draft ?? format(value)}
        onFocus={(e) => { setDraft(format(value)); e.target.select() }}
        onBlur={() => setDraft(null)}
        onChange={(e) => {
          setDraft(e.target.value)
          const n = parse(e.target.value)
          if (Number.isFinite(n) && n >= 0) onChange(n)
        }}
      />
      {suffix && <span>{suffix}</span>}
    </label>
  )
}

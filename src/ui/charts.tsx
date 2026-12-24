import { useRef, useState } from 'react'
import { CITIES, type City } from '../data/cities'
import { LAND } from '../data/land'
import { DENSITY_LABEL, type Density, type SectorId } from '../data/sectors'

/** Five blocks, filled to the rating. */
export function Meter({ value }: { value: Density }) {
  return (
    <span className="meter" role="img" aria-label={`${value} out of 5, ${DENSITY_LABEL[value].toLowerCase()}`}>
      {[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= value ? 'on' : ''} />)}
    </span>
  )
}

const SCALE = 11.4
const SQUASH = Math.cos((22.5 * Math.PI) / 180)
const place = (lon: number, lat: number): [number, number] => [(lon - 68) * SCALE * SQUASH + 8, (37.4 - lat) * SCALE + 6]
const RADIUS = [2.5, 3.2, 4.8, 6.6, 8.6, 11]

export function DensityMap({ sector, value, onPick }: { sector: SectorId; value: string; onPick: (id: string) => void }) {
  const [hover, setHover] = useState<string | null>(null)
  const shown = CITIES.find((c) => c.id === (hover ?? value))!
  const spot = (c: City) => {
    const [x, y] = place(c.lon, c.lat)
    return [x + (c.nudge?.[0] ?? 0), y + (c.nudge?.[1] ?? 0)] as const
  }
  const [sx, sy] = spot(shown)
  const toLeft = sx > 210
  // The list beside the map holds the same choices for keyboards and screen readers.
  return (
    <svg className="map" viewBox="0 0 330 348" aria-hidden="true" onPointerLeave={() => setHover(null)}>
      {LAND.map(([lon, lat], i) => {
        const [x, y] = place(lon, lat)
        return <circle key={i} className="land" cx={x} cy={y} r="1.9" />
      })}
      {[...CITIES].sort((a, b) => b.jobs[sector] - a.jobs[sector]).map((c) => {
        const [x, y] = spot(c)
        const d = c.jobs[sector]
        return (
          <g key={c.id} className={`spot ${c.id === value ? 'picked' : ''}`} onPointerEnter={() => setHover(c.id)} onClick={() => onPick(c.id)}>
            <circle cx={x} cy={y} r={Math.max(9, RADIUS[d])} fill="transparent" />
            <circle className="dot" cx={x} cy={y} r={RADIUS[d]} style={{ opacity: 0.4 + d * 0.12 }} />
          </g>
        )
      })}
      <text className="map-label" x={sx + (toLeft ? -15 : 15)} y={sy + 4} textAnchor={toLeft ? 'end' : 'start'}>
        {shown.name}
      </text>
    </svg>
  )
}

/** Every city as a dot on one line, with yours marked. */
export function Strip({ label, city, read, format }: {
  label: string
  city: City
  read: (c: City) => number | null
  format: (n: number) => string
}) {
  const box = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState<City | null>(null)
  const points = CITIES.flatMap((c) => {
    const v = read(c)
    return v === null ? [] : [{ city: c, v }]
  })
  const low = Math.min(...points.map((p) => p.v))
  const high = Math.max(...points.map((p) => p.v))
  const at = (v: number) => (high === low ? 50 : ((v - low) / (high - low)) * 100)
  const shown = points.find((p) => p.city.id === (near ?? city).id)

  const onMove = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 100
    setNear(points.reduce((a, b) => (Math.abs(at(b.v) - x) < Math.abs(at(a.v) - x) ? b : a)).city)
  }

  return (
    <div className="strip">
      <div className="strip-plot" ref={box} onPointerMove={onMove} onPointerLeave={() => setNear(null)} role="img"
        aria-label={`${label}. ${points.length} cities, from ${format(low)} to ${format(high)}.`}>
        {points.map((p) => (
          <i key={p.city.id} style={{ left: `${at(p.v)}%` }} className={p.city.id === city.id ? 'you' : p.city.id === near?.id ? 'near' : ''} />
        ))}
        {near && shown && (
          <span className="tip" style={{ left: `${Math.min(80, Math.max(20, at(shown.v)))}%` }}>{shown.city.name} {format(shown.v)}</span>
        )}
      </div>
      <div className="strip-ends"><span>{format(low)}</span><span>{format(high)}</span></div>
    </div>
  )
}

export function Bars({ rows, format }: { rows: { id: string; label: string; value: number; muted?: boolean }[]; format: (n: number) => string }) {
  const max = Math.max(...rows.map((r) => r.value), 1)
  return (
    <ul className="bars">
      {rows.map((r) => (
        <li key={r.id} className={r.muted ? 'muted' : ''}>
          <span>{r.label}</span>
          <b>{format(r.value)}</b>
          <i style={{ width: `${(r.value / max) * 100}%` }} />
        </li>
      ))}
    </ul>
  )
}

import {
  Banknote, BookOpen, Car, Clapperboard, Code2, Factory, FlaskConical, Flame, HeartPulse, Pill, Shirt, Truck,
  type LucideIcon,
} from 'lucide-react'
import { CITIES } from '../data/cities'
import { DENSITY_LABEL, SECTORS, type SectorId } from '../data/sectors'
import type { StepProps } from '../state'
import { DensityMap, Meter } from '../ui/charts'
import { Choice, Tile } from '../ui/controls'

const ICONS: Record<SectorId, LucideIcon> = {
  it: Code2, bfsi: Banknote, chem: FlaskConical, pharma: Pill, auto: Car, mfg: Factory,
  textile: Shirt, health: HeartPulse, media: Clapperboard, logistics: Truck, energy: Flame, edu: BookOpen,
}

export function Work({ input, plan, set }: StepProps) {
  const { city, density } = plan
  const sector = SECTORS.find((s) => s.id === input.sector)!
  const ranked = [...CITIES].sort((a, b) => b.jobs[sector.id] - a.jobs[sector.id] || a.name.localeCompare(b.name))
  const best = ranked.filter((c) => c.jobs[sector.id] >= 4 && c.id !== city.id).slice(0, 3).map((c) => c.name)
  const cluster = city.clusters[sector.id]

  return (
    <>
      <Tile title="Job type" className="sectors">
        <Choice
          label="Job type" compact value={input.sector} onChange={(id) => set({ sector: id })}
          items={SECTORS.map((s) => {
            const Icon = ICONS[s.id]
            return { id: s.id, name: s.name, art: <Icon size={18} strokeWidth={1.8} /> }
          })}
        />
      </Tile>

      <Tile span={5} className="map-tile">
        <h2>Where the {sector.noun} jobs are</h2>
        <DensityMap sector={sector.id} value={city.id} onPick={(id) => set({ city: id })} />
      </Tile>

      <Tile title="Your city" span={7}>
        <div role="radiogroup" aria-label="Your city" className="cities">
          {ranked.map((c) => (
            <label key={c.id} className="city-row">
              <input type="radio" name="city" checked={c.id === city.id} onChange={() => set({ city: c.id })} />
              <span>{c.name}</span>
              <Meter value={c.jobs[sector.id]} />
            </label>
          ))}
        </div>
        <p className="note">Bars show how deep the job market is, from very few openings to a national hub. This is our own rating based on known employers and industrial areas, not a headcount.</p>
      </Tile>

      <Tile span={5} className="accent-tile finding">
        <p className="big-word">{DENSITY_LABEL[density]}</p>
        <p>
          {density >= 3
            ? <>{city.name} has {density === 5 ? 'one of the deepest' : 'a real'} {sector.noun} job {density === 5 ? 'markets in the country' : 'market'}: {cluster}. Rival employers give you room to negotiate.</>
            : <>{city.name} has little {sector.noun} work, so an employer there faces few rival offers.{best.length > 0 && <> Your hand is stronger in {best.join(', ')}.</>}</>}
        </p>
      </Tile>

      <Tile title={`What ${city.name} hires for`} span={7}>
        <ul className="profile">
          {[...SECTORS].sort((a, b) => city.jobs[b.id] - city.jobs[a.id]).map((s) => (
            <li key={s.id} className={s.id === sector.id ? 'you' : ''}>
              <span>{s.name}</span>
              <Meter value={city.jobs[s.id]} />
            </li>
          ))}
        </ul>
      </Tile>
    </>
  )
}

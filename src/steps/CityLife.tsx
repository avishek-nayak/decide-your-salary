import type { City } from '../data/cities'
import { CITIES } from '../data/cities'
import { aqi, cityExtras, purifierRooms } from '../lib/costs'
import { millions, rupees } from '../lib/format'
import type { StepProps } from '../state'
import { Strip } from '../ui/charts'
import { Tile } from '../ui/controls'

const mean = ([a, b]: [number, number]) => (a + b) / 2
const percent = (n: number) => `${Math.round(n)}%`
const bloodPressure = (c: City) => mean(c.health.bloodPressure)
const bloodSugar = (c: City) => mean(c.health.bloodSugar)

/** 1 is the lowest value among the cities that have one. */
function rank(city: City, read: (c: City) => number | null) {
  const mine = read(city)
  const values = CITIES.map(read).filter((v): v is number => v !== null)
  return mine === null ? null : values.filter((v) => v < mine).length + 1
}

function waterText(city: City) {
  if (!city.water) return `${city.name} was not in the national tap water test, so plan on a home purifier.`
  const { passed, tested } = city.water
  if (passed === tested) return 'Every tap sample met the drinking water standard.'
  if (passed === 0) return 'No tap sample met the drinking water standard. Plan on a home purifier.'
  return 'Nearly every tap sample met the drinking water standard.'
}

export function CityLife({ input, plan }: StepProps) {
  const { city, costs } = plan
  const air = aqi(city.pm25)
  const extras = cityExtras(city, input.home)
  const rooms = purifierRooms(city, input.home)
  const airRank = rank(city, (c) => c.pm25)!
  const h = city.hospitals

  return (
    <>
      <Tile title="Air quality index" span={5} className="stat">
        <p className="big-number">{air.value}<small>{air.band}</small></p>
        <Strip label="Air quality index" city={city} read={(c) => aqi(c.pm25).value} format={String} />
        <p className="note">
          Year-round average, from {city.pm25} µg/m³ of PM2.5: {Math.round(city.pm25 / 5)} times the WHO guideline.
          {' '}{airRank === 18 ? 'The worst air of the 18 cities.' : `Cleaner than ${18 - airRank} of the other 17 cities.`} Winter days run much higher.
        </p>
      </Tile>

      <Tile title="City population" span={3} className="stat">
        <p className="big-number">{(city.population / 1_000_000).toFixed(1)}<small>million</small></p>
        <Strip label="Population" city={city} read={(c) => c.population} format={millions} />
        {city.populationNote && <p className="note">{city.populationNote}.</p>}
      </Tile>

      <Tile title="Tap water" span={4} className="stat">
        <p className={city.water ? 'big-number' : 'big-word'}>
          {city.water ? <>{city.water.passed} of {city.water.tested}<small>samples passed</small></> : 'Not tested'}
        </p>
        <p className="note">{waterText(city)}{city.water && ' Bureau of Indian Standards, 2019.'}</p>
      </Tile>

      <Tile title="How healthy people are" span={7} className="stat">
        <div className="trio wide">
          <div>
            <p className="mid-number">{percent(bloodPressure(city))}</p><p>have high blood pressure</p>
            <Strip label="Adults with high blood pressure" city={city} read={bloodPressure} format={percent} />
          </div>
          <div>
            <p className="mid-number">{percent(bloodSugar(city))}</p><p>have high blood sugar</p>
            <Strip label="Adults with high blood sugar" city={city} read={bloodSugar} format={percent} />
          </div>
          <div>
            <p className="mid-number">{percent(city.health.overweightWomen)}</p><p>of women are overweight</p>
            <Strip label="Women who are overweight" city={city} read={(c) => c.health.overweightWomen} format={percent} />
          </div>
        </div>
        <p className="note">National Family Health Survey 2019-21, {city.health.area}. Everyone over 15, except weight, which covers women aged 15 to 49.</p>
      </Tile>

      <Tile title="Hospitals nearby" span={5} className="stat">
        {h ? (
          <div className="trio">
            <div><p className="mid-number">{h.private}</p><p>private</p></div>
            <div><p className="mid-number">{h.government}</p><p>government</p></div>
            <div><p className="mid-number">{h.community}</p><p>community</p></div>
          </div>
        ) : <p>No count available for {city.name}.</p>}
        {h && <Strip label="Private hospitals" city={city} read={(c) => c.hospitals?.private ?? null} format={(n) => `${n} private`} />}
        <p className="note">Mapped by OpenStreetMap volunteers within 15 km of the centre. Community includes primary health centres, and many of those are missing.</p>
      </Tile>

      <Tile span={12} className="accent-tile sum">
        <p className="big-number">{rupees(costs.city)}</p>
        <p>
          a month is what {city.name} adds to your budget: {rooms === 0 ? 'no air purifier needed' : `${rooms === 1 ? 'one air purifier' : `${rooms} air purifiers`} (${rupees(extras.air)})`} and {extras.water > 200 ? 'an RO water purifier' : 'a basic water filter'} ({rupees(extras.water)}).
        </p>
      </Tile>

      <Tile span={12}>
        <details>
          <summary>Compare all 18 cities</summary>
          <div className="scroll">
            <table>
              <thead>
                <tr><th>City</th><th>AQI</th><th>Population</th><th>Tap water</th><th>High BP</th><th>High sugar</th><th>Private</th><th>Govt</th><th>Community</th></tr>
              </thead>
              <tbody>
                {CITIES.map((c) => (
                  <tr key={c.id} className={c.id === city.id ? 'you' : ''}>
                    <th scope="row">{c.name}</th>
                    <td>{aqi(c.pm25).value}</td>
                    <td>{millions(c.population)}</td>
                    <td>{c.water ? `${c.water.passed}/${c.water.tested}` : 'Not tested'}</td>
                    <td>{percent(bloodPressure(c))}</td>
                    <td>{percent(bloodSugar(c))}</td>
                    <td>{c.hospitals?.private ?? '–'}</td>
                    <td>{c.hospitals?.government ?? '–'}</td>
                    <td>{c.hospitals?.community ?? '–'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </Tile>
    </>
  )
}

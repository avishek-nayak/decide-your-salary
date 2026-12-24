import { describe, expect, it } from 'vitest'
import { CITIES, cityById } from '../data/cities'
import { HOMES, LIFESTYLES, NEIGHBOURHOODS, SCHOOLS } from '../data/options'
import { SECTORS } from '../data/sectors'
import { aqi, cityExtras, monthlyCosts, rent, schoolFee, total } from './costs'
import { DEFAULTS, judgeOffer, levers, makePlan, type Inputs } from './plan'

const plan = (change: Partial<Inputs> = {}) => makePlan({ ...DEFAULTS, ...change })

describe('job density', () => {
  it('shows Bengaluru as an IT hub with hardly any chemicals work', () => {
    const { jobs } = cityById('bengaluru')
    expect(jobs.it).toBe(5)
    expect(jobs.chem).toBeLessThanOrEqual(1)
    expect(cityById('vadodara').jobs.chem).toBe(5)
  })

  it('names the cluster behind every rating of 3 or more', () => {
    for (const city of CITIES) {
      for (const { id } of SECTORS) {
        if (city.jobs[id] >= 3) expect(city.clusters[id], `${city.id} ${id}`).toBeTruthy()
      }
    }
  })

  it('leaves more room to ask where the market is deeper', () => {
    const hub = plan({ sector: 'it' })
    const thin = plan({ sector: 'chem' })
    expect(hub.target).toBe(thin.target)
    expect(hub.ask).toBeGreaterThan(thin.ask)
  })
})

describe('costs', () => {
  it.each(CITIES.map((c) => c.id))('rise with every step up in %s', (id) => {
    const city = cityById(id)
    const cost = (change: Partial<Inputs>) => total(monthlyCosts(city, { ...DEFAULTS, ...change }))
    const rising = (values: number[]) => values.every((v, i) => i === 0 || v > values[i - 1])
    expect(rising(LIFESTYLES.map((o) => cost({ lifestyle: o.id })))).toBe(true)
    expect(rising(HOMES.map((o) => cost({ home: o.id })))).toBe(true)
    expect(rising(NEIGHBOURHOODS.map((o) => cost({ neighbourhood: o.id })))).toBe(true)
    expect(rising(SCHOOLS.map((o) => cost({ school: o.id })))).toBe(true)
    expect(rising((['bike', 'hatch', 'suv', 'mpv', 'luxury'] as const).map((car) => cost({ car })))).toBe(true)
  })

  it('charge nothing for children when there are none', () => {
    const costs = plan({ children: [] }).costs
    expect(costs.school).toBe(0)
    expect(costs.gifts).toBe(0)
  })

  it('have no school fee before age three', () => {
    expect(schoolFee(cityById('pune'), 'international', 2)).toBe(0)
  })

  it('add purifiers where the air is worse and drop the RO where tap water passes', () => {
    expect(cityExtras(cityById('bengaluru'), 'two').air).toBe(0)
    expect(cityExtras(cityById('delhi'), 'two').air).toBeGreaterThan(cityExtras(cityById('pune'), 'two').air)
    expect(cityExtras(cityById('mumbai'), 'two').water).toBeLessThan(cityExtras(cityById('delhi'), 'two').water)
  })

  it('convert PM2.5 to the CPCB index', () => {
    expect(aqi(30)).toEqual({ value: 50, band: 'Good' })
    expect(aqi(60).value).toBe(100)
    expect(aqi(88.4)).toEqual({ value: 195, band: 'Moderate' })
    expect(aqi(1000).value).toBe(500)
  })

  it('put a 2 BHK between Numbeo one- and three-bedroom rents', () => {
    const city = cityById('chennai')
    expect(rent(city, 'two', 'local')).toBeGreaterThan(rent(city, 'one', 'local'))
    expect(rent(city, 'two', 'local')).toBeLessThan(rent(city, 'three', 'local'))
  })
})

describe('plan', () => {
  it('orders floor, target and opening ask', () => {
    const p = plan()
    expect(p.floor).toBeLessThan(p.target)
    expect(p.target).toBeLessThan(p.ask)
    expect(p.payslip.takeHomeMonthly).toBeGreaterThanOrEqual(p.takeHome)
  })

  it('judges an offer against the floor and the target', () => {
    const p = plan()
    const verdict = (offer: number) => judgeOffer({ ...DEFAULTS, offer }, p).verdict
    expect(verdict(p.target)).toBe('worth')
    expect(verdict(p.floor)).toBe('tight')
    expect(verdict(p.floor - 50_000)).toBe('short')
  })

  it('suggests the electric SUV to someone picking the petrol one', () => {
    const input = { ...DEFAULTS, car: 'suv' as const }
    expect(levers(input, makePlan(input)).map((l) => l.label)).toContain('Electric SUV')
  })

  it('offers levers that really lower the target, biggest first', () => {
    const p = plan()
    const list = levers(DEFAULTS, p)
    expect(list.length).toBeGreaterThan(2)
    for (const l of list) expect(plan(l.change).target).toBe(p.target - l.saves)
    expect(list.map((l) => l.saves)).toEqual(list.map((l) => l.saves).toSorted((a, b) => b - a))
  })
})

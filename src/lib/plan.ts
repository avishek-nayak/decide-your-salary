import { cityById, type City } from '../data/cities'
import { CARS, HOMES, LIFESTYLES, NEIGHBOURHOODS, SCHOOLS } from '../data/options'
import { ASK_MARGIN, type Density, type SectorId } from '../data/sectors'
import { monthlyCosts, total, travelCost, type Costs, type Life } from './costs'
import { ctcForTakeHome, payslip, type Payslip, type PfBasis } from './tax'

export interface Inputs extends Life {
  sector: SectorId
  city: string
  lifestyleNow: Life['lifestyle']
  /** What the household spends in a month today. */
  spendNow: number
  /** Share of take-home to save, 0 to 0.5. */
  saving: number
  pf: PfBasis
  /** CTC on the table, rupees a year. 0 when there is no offer yet. */
  offer: number
}

export const DEFAULTS: Inputs = {
  sector: 'it',
  city: 'bengaluru',
  age: 32,
  partner: true,
  children: [6],
  parents: 0,
  lifestyleNow: 'simple',
  spendNow: 70_000,
  lifestyle: 'comfortable',
  saving: 0.2,
  car: 'hatch',
  home: 'two',
  neighbourhood: 'gated',
  school: 'private',
  activity: 'one',
  gift: 'medium',
  pf: 'ceiling',
  offer: 2_200_000,
}

export interface Plan {
  city: City
  density: Density
  costs: Costs
  /** Monthly cost of the life, before saving. */
  spend: number
  /** Monthly take-home that covers the life and the saving goal. */
  takeHome: number
  /** Covers the life with nothing left over. */
  floor: number
  /** Covers the life and the saving goal. */
  target: number
  /** Where to open, given how many rival employers are nearby. */
  ask: number
  payslip: Payslip
}

export function makePlan(input: Inputs): Plan {
  const city = cityById(input.city)
  const density = city.jobs[input.sector]
  const costs = monthlyCosts(city, input)
  const spend = total(costs)
  const takeHome = spend / (1 - input.saving)
  const floor = ctcForTakeHome(spend, city.professionalTax, input.pf)
  const target = ctcForTakeHome(takeHome, city.professionalTax, input.pf)
  const ask = Math.ceil((target * (1 + ASK_MARGIN[density])) / 50_000) * 50_000
  return { city, density, costs, spend, takeHome, floor, target, ask, payslip: payslip(target, city.professionalTax, input.pf) }
}

export type Verdict = 'worth' | 'tight' | 'short'

export function judgeOffer(input: Inputs, plan: Plan) {
  const slip = payslip(input.offer, plan.city.professionalTax, input.pf)
  const left = slip.takeHomeMonthly - plan.spend
  const verdict: Verdict = input.offer >= plan.target ? 'worth' : left >= 0 ? 'tight' : 'short'
  return { slip, left, verdict, gap: plan.target - input.offer }
}

export interface Lever {
  label: string
  change: Partial<Inputs>
  /** CTC you would no longer need, rupees a year. */
  saves: number
}

/** One step down on each big choice, ranked by how much salary it frees up. */
export function levers(input: Inputs, plan: Plan): Lever[] {
  const stepDown = <T extends { id: string; name: string }>(list: readonly T[], id: string) => {
    const at = list.findIndex((o) => o.id === id)
    return at > 0 ? list[at - 1] : undefined
  }
  const options: { label: string; change: Partial<Inputs> }[] = []
  const lifestyle = stepDown(LIFESTYLES, input.lifestyle)
  if (lifestyle) options.push({ label: `${lifestyle.name} lifestyle`, change: { lifestyle: lifestyle.id } })
  // Cars go by what they cost each month here: an electric SUV can undercut a cheaper petrol one.
  const earners = input.partner ? 2 : 1
  const perMonth = (id: Inputs['car']) => travelCost(plan.city, id, earners)
  const car = CARS.filter((c) => c.id !== 'none' && perMonth(c.id) < perMonth(input.car)).sort((a, b) => perMonth(b.id) - perMonth(a.id))[0]
  if (car) options.push({ label: car.name, change: { car: car.id } })
  const home = stepDown(HOMES, input.home)
  if (home) options.push({ label: home.name, change: { home: home.id } })
  const area = stepDown(NEIGHBOURHOODS, input.neighbourhood)
  if (area) options.push({ label: area.name, change: { neighbourhood: area.id } })
  const school = stepDown(SCHOOLS, input.school)
  if (school && input.children.some((age) => age >= 3)) {
    options.push({ label: `${school.name} school`, change: { school: school.id } })
  }
  return options
    .map((o) => ({ ...o, saves: plan.target - makePlan({ ...input, ...o.change }).target }))
    .filter((o) => o.saves > 0)
    .sort((a, b) => b.saves - a.saves)
}

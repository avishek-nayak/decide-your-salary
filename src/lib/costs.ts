import type { City } from '../data/cities'
import {
  ACTIVITIES, CARS, GIFTS, HOMES, LIFESTYLES, NEIGHBOURHOODS, byId,
  type ActivityId, type CarId, type GiftId, type HomeId, type LifestyleId, type NeighbourhoodId, type SchoolId,
} from '../data/options'

export interface Life {
  age: number
  partner: boolean
  /** Age of each child living with you. */
  children: number[]
  /** Parents or in-laws living with you. */
  parents: number
  lifestyle: LifestyleId
  car: CarId
  home: HomeId
  neighbourhood: NeighbourhoodId
  school: SchoolId
  activity: ActivityId
  gift: GiftId
}

export const COST_LABELS = {
  home: 'Rent and maintenance',
  bills: 'Power, internet and phones',
  food: 'Food at home',
  outings: 'Eating out',
  personal: 'Help, clothes and fitness',
  travel: 'Car and commute',
  holidays: 'Holidays',
  school: 'School and activities',
  gifts: 'Gifts for the children',
  medical: 'Health cover and doctors',
  city: 'Cleaner air and water',
} as const
export type CostId = keyof typeof COST_LABELS
export type Costs = Record<CostId, number>

const LOAN_SHARE = 0.8
const LOAN_MONTHS = 60
const LOAN_RATE = 0.09 / 12
const ON_ROAD = 1.15
const KM_PER_MONTH = 900
const EV_TARIFF = 8

/** India's own annual limit for PM2.5, µg/m³. The WHO guideline is 5. */
export const PM25_LIMIT = 40

const adults = (life: Life) => 1 + (life.partner ? 1 : 0) + life.parents

export function rent(city: City, homeId: HomeId, neighbourhoodId: NeighbourhoodId): number {
  const home = byId(HOMES, homeId)
  const area = byId(NEIGHBOURHOODS, neighbourhoodId)
  const one = area.central ? city.rent.oneCentral : city.rent.one
  const three = area.central ? city.rent.threeCentral : city.rent.three
  // Numbeo reports 1 and 3 bedrooms. Two sits between them, a villa above.
  const base = { one, two: Math.sqrt(one * three), three, villa: three * 1.7 }[homeId]
  return base * area.factor + home.sqft * area.maintenance
}

export function carCost(city: City, carId: CarId) {
  const car = byId(CARS, carId)
  const onRoad = car.price * ON_ROAD
  const loan = onRoad * LOAN_SHARE
  const growth = (1 + LOAN_RATE) ** LOAN_MONTHS
  const emi = (loan * LOAN_RATE * growth) / (growth - 1)
  const energy = car.kmPerUnit ? (KM_PER_MONTH / car.kmPerUnit) * (car.id === 'ev' ? EV_TARIFF : city.petrol) : 0
  return { upfront: onRoad - loan, emi, running: energy + car.upkeep, monthly: emi + energy + car.upkeep }
}

/** Everything it costs to get around in a month, cabs and passes included. */
export function travelCost(city: City, carId: CarId, earners: number): number {
  const car = byId(CARS, carId)
  return carCost(city, carId).monthly + car.cabs + (carId === 'none' ? city.transitPass * earners : 0)
}

/** Monthly fee for one child, by age. */
export function schoolFee(city: City, school: SchoolId, age: number): number {
  if (age < 3) return 0
  if (age < 6) {
    return city.preschool * { government: 0.05, budget: 0.45, private: 0.9, international: 2 }[school]
  }
  if (age >= 18) return { government: 5000, budget: 10000, private: 25000, international: 60000 }[school]
  const level = Math.min(1.6, Math.max(0.7, city.preschool / 8700))
  return {
    government: 700,
    budget: 3000 * level,
    private: 8000 * level,
    international: Math.max(300_000, city.internationalSchoolYear) / 12,
  }[school]
}

/** Family floater premium per year for ₹10 lakh cover, by age of the older partner. */
function floaterPremium(life: Life): number {
  const forFour =
    life.age <= 35 ? 27_300 : life.age <= 45 ? 28_900 : life.age <= 50 ? 37_900 : life.age <= 55 ? 48_000 : 62_000
  const share = 0.42 + (life.partner ? 0.3 : 0) + Math.min(life.children.length, 4) * 0.14
  return forFour * share
}

/** CPCB air quality index for a PM2.5 level. */
export function aqi(pm25: number): { value: number; band: string } {
  const bands: [upTo: number, index: number, band: string][] = [
    [30, 50, 'Good'],
    [60, 100, 'Satisfactory'],
    [90, 200, 'Moderate'],
    [120, 300, 'Poor'],
    [250, 400, 'Very poor'],
    [380, 500, 'Severe'],
  ]
  let from = 0
  let low = 0
  for (const [upTo, index, band] of bands) {
    if (pm25 <= upTo) return { value: Math.round(low + ((pm25 - from) / (upTo - from)) * (index - low)), band }
    from = upTo
    low = index
  }
  return { value: 500, band: 'Severe' }
}

/** Rooms that need an air purifier, given the city's annual PM2.5. */
export function purifierRooms(city: City, homeId: HomeId): number {
  if (city.pm25 <= 30) return 0
  return city.pm25 <= PM25_LIMIT ? 1 : byId(HOMES, homeId).bedrooms
}

export function cityExtras(city: City, homeId: HomeId) {
  // Machine over five years, filters and power. Heavy smog doubles filter changes.
  const perRoom = city.pm25 > 60 ? 850 : 550
  const air = purifierRooms(city, homeId) * perRoom
  const tapPasses = city.water !== null && city.water.passed / city.water.tested >= 0.9
  const water = tapPasses ? 200 : 500
  return { air, water }
}

export function monthlyCosts(city: City, life: Life): Costs {
  const style = byId(LIFESTYLES, life.lifestyle)
  const grown = adults(life)
  const kids = life.children.length
  const members = grown + kids
  const earners = life.partner ? 2 : 1
  const extras = cityExtras(city, life.home)
  const activity = byId(ACTIVITIES, life.activity).monthly

  return {
    home: rent(city, life.home, life.neighbourhood),
    bills: city.utilities * byId(HOMES, life.home).utilities + city.broadband + 370 * grown,
    food: style.foodPerAdult * city.groceryIndex * (grown + kids * 0.7),
    outings: style.outings * (city.mealForTwo / 2) * (grown + kids * 0.6),
    personal: style.help + style.personal * (earners + (life.parents + kids) * 0.5) + city.gym * Math.min(style.gyms, earners),
    travel: travelCost(city, life.car, earners),
    holidays: (style.holidayPerPerson * members) / 12,
    school: life.children.reduce((sum, age) => sum + schoolFee(city, life.school, age) + (age >= 4 && age < 18 ? activity : age < 3 ? 5000 : 0), 0),
    gifts: (byId(GIFTS, life.gift).yearly * kids) / 12,
    medical: (floaterPremium(life) + life.parents * 36_000) / 12 + (earners * 450 + kids * 400 + life.parents * 1500),
    city: extras.air + extras.water,
  }
}

export const total = (costs: Costs) => Object.values(costs).reduce((a, b) => a + b, 0)

/** National price assumptions behind each choice. City prices scale them in lib/costs.ts. */

export const LIFESTYLES = [
  {
    id: 'simple', name: 'Simple', blurb: 'Home food, one meal out, a trip home each year',
    foodPerAdult: 3200, outings: 1, help: 0, personal: 1200, gyms: 0, holidayPerPerson: 6000,
  },
  {
    id: 'comfortable', name: 'Comfortable', blurb: 'Part-time help, a gym, a short holiday each year',
    foodPerAdult: 4800, outings: 3, help: 3500, personal: 2500, gyms: 1, holidayPerPerson: 20000,
  },
  {
    id: 'premium', name: 'Premium', blurb: 'Cook and cleaner, eating out weekly, one big trip',
    foodPerAdult: 7500, outings: 6, help: 10000, personal: 5500, gyms: 2, holidayPerPerson: 60000,
  },
  {
    id: 'luxury', name: 'Luxury', blurb: 'Full-time help, fine dining, holidays abroad',
    foodPerAdult: 12000, outings: 10, help: 26000, personal: 14000, gyms: 2, holidayPerPerson: 180000,
  },
] as const
export type LifestyleId = (typeof LIFESTYLES)[number]['id']

/** `price` is a mid-range ex-showroom price. `upkeep` is insurance, service and tyres per month. */
export const CARS = [
  { id: 'none', name: 'No vehicle', blurb: 'Bus, metro and cabs', price: 0, kmPerUnit: 0, upkeep: 0, cabs: 2500 },
  { id: 'bike', name: 'Two-wheeler', blurb: 'Activa, Splendor', price: 95_000, kmPerUnit: 48, upkeep: 600, cabs: 1000 },
  { id: 'hatch', name: 'Hatchback', blurb: 'Swift, i20', price: 750_000, kmPerUnit: 17, upkeep: 2000, cabs: 0 },
  { id: 'suv', name: 'Compact SUV', blurb: 'Nexon, Creta', price: 1_300_000, kmPerUnit: 13, upkeep: 2800, cabs: 0 },
  { id: 'ev', name: 'Electric SUV', blurb: 'Nexon EV, Windsor', price: 1_500_000, kmPerUnit: 6.5, upkeep: 2600, cabs: 0 },
  { id: 'mpv', name: 'Seven-seater', blurb: 'Innova Hycross', price: 2_300_000, kmPerUnit: 14, upkeep: 4200, cabs: 0 },
  { id: 'luxury', name: 'Luxury', blurb: 'BMW 3 Series, C‑Class', price: 5_000_000, kmPerUnit: 11, upkeep: 14000, cabs: 0 },
] as const
export type CarId = (typeof CARS)[number]['id']

export const HOMES = [
  { id: 'one', name: '1 BHK', bedrooms: 1, sqft: 600, utilities: 0.7 },
  { id: 'two', name: '2 BHK', bedrooms: 2, sqft: 1000, utilities: 1 },
  { id: 'three', name: '3 BHK', bedrooms: 3, sqft: 1500, utilities: 1.45 },
  { id: 'villa', name: 'Villa', bedrooms: 4, sqft: 2600, utilities: 2.1 },
] as const
export type HomeId = (typeof HOMES)[number]['id']

/** `central` picks Numbeo's city-centre rent. `maintenance` is rupees per sq ft per month. */
export const NEIGHBOURHOODS = [
  { id: 'local', name: 'Local lanes', blurb: 'Mixed, long-time residents, low rent', central: false, factor: 0.75, maintenance: 0 },
  { id: 'gated', name: 'Gated families', blurb: 'Children to play with, guards, a park', central: false, factor: 1.1, maintenance: 2.5 },
  { id: 'central', name: 'City centre', blurb: 'Working couples, short commute', central: true, factor: 1, maintenance: 2 },
  { id: 'enclave', name: 'Premium enclave', blurb: 'Senior executives, clubhouse, pool', central: true, factor: 1.35, maintenance: 5 },
] as const
export type NeighbourhoodId = (typeof NEIGHBOURHOODS)[number]['id']

/** `private` scales with the city's own fee level. */
export const SCHOOLS = [
  { id: 'government', name: 'Government', blurb: 'State or Kendriya Vidyalaya' },
  { id: 'budget', name: 'Budget private', blurb: 'State board, near home' },
  { id: 'private', name: 'CBSE or ICSE', blurb: 'Established private school' },
  { id: 'international', name: 'International', blurb: 'IB or Cambridge' },
] as const
export type SchoolId = (typeof SCHOOLS)[number]['id']

export const ACTIVITIES = [
  { id: 'none', name: 'None', monthly: 0 },
  { id: 'one', name: 'One activity', monthly: 2000 },
  { id: 'tuition', name: 'Activity and tuition', monthly: 6000 },
] as const
export type ActivityId = (typeof ACTIVITIES)[number]['id']

export const GIFTS = [
  { id: 'small', name: 'Small treats', blurb: 'Books, a birthday toy', yearly: 6000 },
  { id: 'medium', name: 'Birthday and festivals', blurb: 'Party at home, a cycle, new clothes', yearly: 20000 },
  { id: 'big', name: 'Big birthdays', blurb: 'Party hall, a tablet, a console', yearly: 60000 },
  { id: 'grand', name: 'No limit', blurb: 'Themed party, travel, latest gadgets', yearly: 150000 },
] as const
export type GiftId = (typeof GIFTS)[number]['id']

export const byId = <T extends { id: string }>(list: readonly T[], id: string): T =>
  list.find((item) => item.id === id) ?? list[0]

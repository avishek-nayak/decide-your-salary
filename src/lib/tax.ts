/**
 * Salary structure for India, new tax regime, FY 2026-27.
 * All figures are rupees per year unless a name says "Monthly".
 */

const SLABS: [upTo: number, rate: number][] = [
  [400_000, 0],
  [800_000, 0.05],
  [1_200_000, 0.1],
  [1_600_000, 0.15],
  [2_000_000, 0.2],
  [2_400_000, 0.25],
  [Infinity, 0.3],
]

const SURCHARGE: [above: number, rate: number][] = [
  [20_000_000, 0.25],
  [10_000_000, 0.15],
  [5_000_000, 0.1],
]

const REBATE_LIMIT = 1_200_000
const CESS = 0.04
export const STANDARD_DEDUCTION = 75_000

/** Statutory PF wage ceiling per month, raised from 15,000 on 17 September 2026. */
export const PF_CEILING_MONTHLY = 25_000
const PF_RATE = 0.12
/** The labour codes make basic pay at least half of total pay. */
const BASIC_SHARE = 0.5
const GRATUITY_RATE = 15 / 26 / 12

export type PfBasis = 'ceiling' | 'full'

function slabTax(taxable: number): number {
  let tax = 0
  let from = 0
  for (const [upTo, rate] of SLABS) {
    if (taxable <= from) break
    tax += (Math.min(taxable, upTo) - from) * rate
    from = upTo
  }
  return tax
}

function withSurcharge(taxable: number): number {
  const base = slabTax(taxable)
  const band = SURCHARGE.findIndex(([above]) => taxable > above)
  if (band === -1) return base

  const [above, rate] = SURCHARGE[band]
  // Marginal relief: crossing a threshold never costs more than the income above it.
  const lowerRate = SURCHARGE[band + 1]?.[1] ?? 0
  const atThreshold = slabTax(above) * (1 + lowerRate)
  return Math.min(base * (1 + rate), atThreshold + (taxable - above))
}

/** Income tax on taxable salary, including rebate, surcharge, marginal relief and cess. */
export function incomeTax(taxable: number): number {
  if (taxable <= REBATE_LIMIT) return 0
  const tax = Math.min(withSurcharge(taxable), taxable - REBATE_LIMIT)
  return tax * (1 + CESS)
}

export interface Payslip {
  ctc: number
  employerPf: number
  gratuity: number
  gross: number
  employeePf: number
  professionalTax: number
  incomeTax: number
  takeHome: number
  takeHomeMonthly: number
}

export function payslip(ctc: number, professionalTax: number, pf: PfBasis): Payslip {
  const basic = ctc * BASIC_SHARE
  const pfWage = pf === 'full' ? basic : Math.min(basic, PF_CEILING_MONTHLY * 12)
  const employerPf = pfWage * PF_RATE
  const gratuity = basic * GRATUITY_RATE
  const gross = ctc - employerPf - gratuity
  const tax = incomeTax(Math.max(0, gross - STANDARD_DEDUCTION))
  const takeHome = gross - employerPf - professionalTax - tax
  return {
    ctc,
    employerPf,
    gratuity,
    gross,
    employeePf: employerPf,
    professionalTax,
    incomeTax: tax,
    takeHome,
    takeHomeMonthly: takeHome / 12,
  }
}

/** Smallest CTC, rounded up to the next 10,000, whose monthly take-home covers `monthly`. */
export function ctcForTakeHome(monthly: number, professionalTax: number, pf: PfBasis): number {
  if (monthly <= 0) return 0
  const enough = (ctc: number) => payslip(ctc, professionalTax, pf).takeHomeMonthly >= monthly
  let low = 0
  let high = 1_000_000
  while (!enough(high)) high *= 2
  while (high - low > 100) {
    const mid = (low + high) / 2
    if (enough(mid)) high = mid
    else low = mid
  }
  let ctc = Math.ceil(high / 10_000) * 10_000
  // Cess makes take-home dip slightly inside the rebate-relief band, so confirm after rounding.
  while (!enough(ctc)) ctc += 10_000
  return ctc
}

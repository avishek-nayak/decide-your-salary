const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })

/** ₹1,23,456 */
export const rupees = (n: number) => `${n < 0 ? '−' : ''}₹${inr.format(Math.abs(Math.round(n)))}`

/** Rounded to the nearest hundred, for estimates. */
export const about = (n: number) => rupees(Math.round(n / 100) * 100)

/** Annual rupees as lakhs per annum: 28.4 */
export const lpa = (n: number) => (n / 100_000).toFixed(1)

/** ₹2.7 L or ₹1.2 Cr */
export function short(n: number): string {
  if (n >= 10_000_000) return `₹${(n / 10_000_000).toFixed(1)} Cr`
  if (n >= 100_000) return `₹${(n / 100_000).toFixed(1)} L`
  return rupees(n)
}

/** 15,257,000 as 15.3 million */
export const millions = (n: number) => `${(n / 1_000_000).toFixed(1)} million`

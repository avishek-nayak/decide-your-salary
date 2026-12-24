import { describe, expect, it } from 'vitest'
import { ctcForTakeHome, incomeTax, payslip } from './tax'

describe('incomeTax, new regime FY 2026-27', () => {
  it('is zero up to the 12 lakh rebate limit', () => {
    expect(incomeTax(400_000)).toBe(0)
    expect(incomeTax(1_200_000)).toBe(0)
  })

  it('gives marginal relief just above 12 lakh', () => {
    // Slab tax would be 61,500; relief caps it at the 10,000 earned above the limit.
    expect(incomeTax(1_210_000)).toBeCloseTo(10_000 * 1.04)
  })

  it('matches the published slab totals', () => {
    expect(incomeTax(1_600_000)).toBeCloseTo(120_000 * 1.04)
    expect(incomeTax(2_000_000)).toBeCloseTo(200_000 * 1.04)
    expect(incomeTax(2_400_000)).toBeCloseTo(300_000 * 1.04)
    expect(incomeTax(3_000_000)).toBeCloseTo(480_000 * 1.04)
  })

  it('adds surcharge above 50 lakh with relief at the edge', () => {
    const at50 = 1_080_000
    expect(incomeTax(5_000_000)).toBeCloseTo(at50 * 1.04)
    expect(incomeTax(5_010_000)).toBeCloseTo((at50 + 10_000) * 1.04)
    expect(incomeTax(6_000_000)).toBeCloseTo(1_380_000 * 1.1 * 1.04)
    expect(incomeTax(10_010_000)).toBeCloseTo((2_580_000 * 1.1 + 10_000) * 1.04)
    expect(incomeTax(30_000_000)).toBeCloseTo((300_000 + 27_600_000 * 0.3) * 1.25 * 1.04)
  })
})

describe('payslip', () => {
  it('adds up to the CTC', () => {
    const p = payslip(2_500_000, 2400, 'ceiling')
    expect(p.employerPf).toBeCloseTo(36_000)
    expect(p.employerPf + p.gratuity + p.employeePf + p.professionalTax + p.incomeTax + p.takeHome).toBeCloseTo(2_500_000)
  })

  it('takes PF on full basic when asked', () => {
    expect(payslip(2_500_000, 0, 'full').employeePf).toBeCloseTo(150_000)
  })
})

describe('ctcForTakeHome', () => {
  it.each([20_000, 85_000, 88_000, 95_000, 150_000, 400_000, 1_000_000])('covers %i a month without overshooting', (monthly) => {
    for (const pf of ['ceiling', 'full'] as const) {
      const ctc = ctcForTakeHome(monthly, 2400, pf)
      expect(payslip(ctc, 2400, pf).takeHomeMonthly).toBeGreaterThanOrEqual(monthly)
      expect(payslip(ctc - 20_000, 2400, pf).takeHomeMonthly).toBeLessThan(monthly)
    }
  })
})

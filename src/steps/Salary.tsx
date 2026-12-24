import { AlertTriangle, ArrowDown, CheckCircle2, XCircle } from 'lucide-react'
import { LIFESTYLES, byId } from '../data/options'
import { ASK_MARGIN, SECTORS } from '../data/sectors'
import { COST_LABELS, type CostId } from '../lib/costs'
import { about, lpa, rupees } from '../lib/format'
import { judgeOffer, levers, type Plan } from '../lib/plan'
import type { StepProps } from '../state'
import { Bars } from '../ui/charts'
import { NumberField, Slider, Tile } from '../ui/controls'
import { digits } from './Family'

function Scale({ plan, offer }: { plan: Plan; offer: number }) {
  const low = plan.floor * 0.72
  const high = plan.ask * 1.08
  const at = (n: number) => Math.min(100, Math.max(0, ((n - low) / (high - low)) * 100))
  const marks = [
    { id: 'floor', n: plan.floor, text: 'Walk away below' },
    { id: 'target', n: plan.target, text: 'Worth it from' },
    { id: 'ask', n: plan.ask, text: 'Open at' },
  ]
  return (
    <div className="scale">
      <div className="scale-bar" aria-hidden="true">
        <i className="z-short" style={{ width: `${at(plan.floor)}%` }} />
        <i className="z-tight" style={{ width: `${at(plan.target) - at(plan.floor)}%` }} />
        <i className="z-worth" style={{ flex: 1 }} />
        <u style={{ left: `${at(plan.ask)}%` }} />
        {offer > 0 && <b style={{ left: `${at(offer)}%` }}><span>Offer {lpa(offer)}</span></b>}
      </div>
      <dl>
        {marks.map((m) => (
          <div key={m.id} className={m.id}><dt>{m.text}</dt><dd>₹{lpa(m.n)} L</dd></div>
        ))}
      </dl>
    </div>
  )
}

export function Salary({ input, plan, set }: StepProps) {
  const { city, costs, density, payslip: slip } = plan
  const sector = SECTORS.find((s) => s.id === input.sector)!
  const offer = judgeOffer(input, plan)
  const more = lpa(Math.max(0, offer.gap))
  const verdict = {
    worth: { Icon: CheckCircle2, title: 'Worth taking', text: `${about(offer.left)} left each month after paying for this life. That meets your saving goal.` },
    tight: { Icon: AlertTriangle, title: 'Pays the bills only', text: `${about(offer.left)} left each month, short of your saving goal. Ask for ₹${more} L more.` },
    short: { Icon: XCircle, title: 'Falls short', text: `${about(-offer.left)} a month less than this life costs. Ask for ₹${more} L more, or trim the plan.` },
  }[offer.verdict]
  const trims = levers(input, plan)
  const ratio = plan.spend / Math.max(1, input.spendNow)

  return (
    <>
      <Tile span={8} className="hero-tile">
        <h2>For this life in {city.name}, the salary to agree on is</h2>
        <p className="hero-number">₹{lpa(plan.target)} <small>lakh a year, CTC</small></p>
        <p>
          {rupees(plan.takeHome)} in hand each month: {rupees(plan.spend)} to live on{input.saving > 0 && <> and {rupees(plan.takeHome - plan.spend)} saved</>}.
        </p>
        <Scale plan={plan} offer={input.offer} />
      </Tile>

      <Tile title="The offer you have" span={4} className={`offer ${input.offer > 0 ? offer.verdict : ''}`}>
        <NumberField
          label="Offer in lakh a year" prefix="₹" suffix="L a year" value={input.offer / 100_000}
          format={(n) => String(Math.round(n * 100) / 100)} parse={digits} onChange={(n) => set({ offer: Math.round(n * 100_000) })}
        />
        <Slider label="Offer" value={input.offer / 100_000} min={0} max={Math.ceil((plan.ask * 1.4) / 100_000)} step={0.5} text={`${lpa(input.offer)} lakh`} onChange={(n) => set({ offer: n * 100_000 })} />
        <div className="verdict" aria-live="polite">
          {input.offer > 0 ? (
            <><p className="big-word"><verdict.Icon size={24} aria-hidden="true" /> {verdict.title}</p><p>{verdict.text}</p></>
          ) : <p>Enter an offer to see whether it pays for this life.</p>}
        </div>
      </Tile>

      <Tile title="Where the month goes" span={7}>
        <Bars
          format={about}
          rows={[
            ...(Object.keys(COST_LABELS) as CostId[]).map((id) => ({ id, label: COST_LABELS[id], value: costs[id] })).filter((r) => r.value > 0).sort((a, b) => b.value - a.value),
            ...(input.saving > 0 ? [{ id: 'saving', label: 'Saved', value: plan.takeHome - plan.spend, muted: true }] : []),
          ]}
        />
      </Tile>

      <Tile title="From CTC to your account" span={5}>
        <table className="slip">
          <tbody>
            <tr><th scope="row">CTC</th><td>{rupees(slip.ctc)}</td></tr>
            <tr><th scope="row">Employer provident fund</th><td>−{rupees(slip.employerPf)}</td></tr>
            <tr><th scope="row">Gratuity</th><td>−{rupees(slip.gratuity)}</td></tr>
            <tr><th scope="row">Your provident fund</th><td>−{rupees(slip.employeePf)}</td></tr>
            {slip.professionalTax > 0 && <tr><th scope="row">Professional tax</th><td>−{rupees(slip.professionalTax)}</td></tr>}
            <tr><th scope="row">Income tax</th><td>{slip.incomeTax > 0 ? `−${rupees(slip.incomeTax)}` : 'None'}</td></tr>
          </tbody>
          <tfoot><tr><th scope="row">In hand, a year</th><td>{rupees(slip.takeHome)}</td></tr></tfoot>
        </table>
        <div className="segment" role="radiogroup" aria-label="Provident fund is paid on">
          {([['ceiling', 'PF on ₹25,000'], ['full', 'PF on full basic']] as const).map(([id, name]) => (
            <label key={id}><input type="radio" name="pf" checked={input.pf === id} onChange={() => set({ pf: id })} /><span>{name}</span></label>
          ))}
        </div>
        <p className="note">New tax regime, 2026-27, with basic pay at half of CTC. Your offer letter says which PF basis applies.</p>
      </Tile>

      <Tile title="Today and the life you want" span={4}>
        <Bars format={about} rows={[
          { id: 'now', label: `${byId(LIFESTYLES, input.lifestyleNow).name}, today`, value: input.spendNow, muted: true },
          { id: 'then', label: `${byId(LIFESTYLES, input.lifestyle).name}, in ${city.name}`, value: plan.spend },
        ]} />
        <p className="note">
          {ratio >= 1.05 ? `The plan costs ${ratio.toFixed(1)} times what you spend now.` : ratio <= 0.95 ? 'You already spend more than this plan. Check that nothing is missing.' : 'The plan costs about what you spend now.'}
        </p>
      </Tile>

      <Tile title="Why open higher" span={4}>
        <p className="big-number">+{Math.round(ASK_MARGIN[density] * 100)}%</p>
        <p>
          Open at ₹{lpa(plan.ask)} L. {density >= 4 ? `${city.name} is thick with ${sector.noun} employers, so you can leave room to be bargained down.`
            : density === 3 ? `${city.name} has enough ${sector.noun} employers for a fair counter-offer.`
            : `${city.name} has few ${sector.noun} employers, so keep the opening close to your target.`}
        </p>
        <p className="note">A rule of thumb from the job density rating.</p>
      </Tile>

      <Tile title="Bring the number down" span={4}>
        {trims.length > 0 ? (
          <ul className="levers">
            {trims.map((l) => (
              <li key={l.label}>
                <button type="button" onClick={() => set(l.change)}>
                  <span>{l.label}</span><b><ArrowDown size={15} aria-hidden="true" /> ₹{lpa(l.saves)} L</b>
                </button>
              </li>
            ))}
          </ul>
        ) : <p>This plan is already as lean as the choices go.</p>}
        <p className="note">Tap one to apply it.</p>
      </Tile>
    </>
  )
}

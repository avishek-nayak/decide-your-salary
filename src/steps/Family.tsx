import { Plus, X } from 'lucide-react'
import { LIFESTYLES } from '../data/options'
import { about, rupees } from '../lib/format'
import type { StepProps } from '../state'
import { Choice, NumberField, Slider, Stepper, Tile } from '../ui/controls'

/** Reads "₹85,000" or "22.5". An empty field counts as zero. */
export const digits = (text: string) => Number(text.replace(/[^\d.]/g, ''))

export function Children({ input, set }: Pick<StepProps, 'input' | 'set'>) {
  const setAge = (at: number, age: number) => set({ children: input.children.map((a, i) => (i === at ? age : a)) })
  return (
    <div className="kids">
      {input.children.map((age, i) => (
        <div key={i} className="kid">
          <span>Child {i + 1}<small>age</small></span>
          <Stepper label={`Age of child ${i + 1}`} value={age} min={0} max={24} onChange={(n) => setAge(i, n)} />
          <button type="button" className="ghost icon" aria-label={`Remove child ${i + 1}`} onClick={() => set({ children: input.children.filter((_, j) => j !== i) })}>
            <X size={18} />
          </button>
        </div>
      ))}
      {input.children.length < 5 && (
        <button type="button" className="ghost" onClick={() => set({ children: [...input.children, 5] })}>
          <Plus size={16} /> Add a child
        </button>
      )}
    </div>
  )
}

export function Family({ input, plan, set }: StepProps) {
  const members = 1 + (input.partner ? 1 : 0) + input.children.length + input.parents
  return (
    <>
      <Tile title="Your age" span={4}>
        <p className="big-number">{input.age}</p>
        <Slider label="Your age" value={input.age} min={20} max={65} onChange={(age) => set({ age })} />
        <p className="note">Sets the price of family health cover.</p>
      </Tile>

      <Tile title={`At home: ${members} ${members === 1 ? 'person' : 'people'}`} span={8}>
        <div className="household">
          <div>
            <div className="line">
              <span id="partner-label">Partner</span>
              <button type="button" role="switch" aria-checked={input.partner} aria-labelledby="partner-label" className="switch" onClick={() => set({ partner: !input.partner })}><i /></button>
            </div>
            <div className="line">
              <span>Parents living with you</span>
              <Stepper label="Parents living with you" value={input.parents} min={0} max={4} onChange={(parents) => set({ parents })} />
            </div>
          </div>
          <Children input={input} set={set} />
        </div>
      </Tile>

      <Tile title="How you live now" span={7}>
        <Choice
          label="How you live now" min={190} value={input.lifestyleNow} onChange={(lifestyleNow) => set({ lifestyleNow })}
          items={LIFESTYLES.map(({ id, name, blurb }) => ({ id, name, blurb }))}
        />
      </Tile>

      <Tile title="What you spend in a month" span={5}>
        <NumberField
          label="Monthly spend in rupees" prefix="₹" value={input.spendNow}
          format={(n) => rupees(n).slice(1)} parse={digits} onChange={(spendNow) => set({ spendNow })}
        />
        <Slider label="Monthly spend" value={input.spendNow} min={10_000} max={400_000} step={5_000} text={rupees(input.spendNow)} onChange={(spendNow) => set({ spendNow })} />
        <p className="note">
          Rent, food, travel, fees, everything. The life you are planning costs {about(plan.spend)} a month in {plan.city.name}.
        </p>
      </Tile>
    </>
  )
}

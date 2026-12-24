import { ACTIVITIES, GIFTS, SCHOOLS } from '../data/options'
import { schoolFee } from '../lib/costs'
import { about, rupees } from '../lib/format'
import type { StepProps } from '../state'
import { Choice, Tile } from '../ui/controls'
import { Children } from './Family'

export function Schooling({ input, plan, set }: StepProps) {
  const { city, costs } = plan
  const kids = input.children

  if (kids.length === 0) {
    return (
      <Tile span={12}>
        <h2>No children in this plan</h2>
        <p className="note">Add a child to budget for school, activities and gifts, or carry on to your city.</p>
        <Children input={input} set={set} />
      </Tile>
    )
  }

  const fees = (school: (typeof SCHOOLS)[number]['id']) => kids.reduce((sum, age) => sum + schoolFee(city, school, age), 0)
  return (
    <>
      <Tile title="School" span={8}>
        <Choice
          label="School" min={200} value={input.school} onChange={(school) => set({ school })}
          items={SCHOOLS.map(({ id, name, blurb }) => ({ id, name, blurb, figure: `${about(fees(id))} a month` }))}
        />
        <p className="note">Fees in {city.name} for {kids.length === 1 ? 'your child' : `all ${kids.length} children`}. Preschool from age 3, college from 18.</p>
      </Tile>

      <Tile title="Your children" span={4}><Children input={input} set={set} /></Tile>

      <Tile title="Gifts and birthdays" span={8}>
        <Choice
          label="Gifts and birthdays" min={200} value={input.gift} onChange={(gift) => set({ gift })}
          items={GIFTS.map(({ id, name, blurb, yearly }) => ({ id, name, blurb, figure: `${rupees(yearly)} a year each` }))}
        />
      </Tile>

      <Tile title="After school" span={4}>
        <Choice
          label="After school" min={200} value={input.activity} onChange={(activity) => set({ activity })}
          items={ACTIVITIES.map(({ id, name, monthly }) => ({ id, name, figure: monthly ? `${rupees(monthly)} a month each` : 'Free play' }))}
        />
      </Tile>

      <Tile span={12} className="accent-tile sum">
        <p className="big-number">{about(costs.school + costs.gifts)}</p>
        <p>a month for the children, {Math.round(((costs.school + costs.gifts) / plan.spend) * 100)}% of what this life costs.</p>
      </Tile>
    </>
  )
}

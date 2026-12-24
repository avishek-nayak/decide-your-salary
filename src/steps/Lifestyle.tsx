import { CARS, HOMES, LIFESTYLES, NEIGHBOURHOODS } from '../data/options'
import { carCost, monthlyCosts, rent, travelCost } from '../lib/costs'
import { about, rupees, short } from '../lib/format'
import type { Inputs } from '../lib/plan'
import type { StepProps } from '../state'
import { CarArt, PlanArt } from '../ui/art'
import { Choice, Slider, Tile } from '../ui/controls'

const monthly = (n: number) => `${about(n)} a month`

export function Lifestyle({ input, plan, set }: StepProps) {
  const { city } = plan
  const earners = input.partner ? 2 : 1
  const living = (lifestyle: Inputs['lifestyle']) => {
    const c = monthlyCosts(city, { ...input, lifestyle })
    return c.food + c.outings + c.personal + c.holidays
  }
  const car = carCost(city, input.car)

  return (
    <>
      <Tile title="Lifestyle you want" span={8}>
        <Choice
          label="Lifestyle you want" min={200} value={input.lifestyle} onChange={(lifestyle) => set({ lifestyle })}
          items={LIFESTYLES.map(({ id, name, blurb }) => ({ id, name, blurb, figure: monthly(living(id)) }))}
        />
      </Tile>

      <Tile title="Save each month" span={4} className="accent-tile">
        <p className="big-number">{Math.round(input.saving * 100)}%</p>
        <Slider label="Share of take-home to save" value={Math.round(input.saving * 100)} min={0} max={50} step={5} text={`${Math.round(input.saving * 100)} percent`} onChange={(n) => set({ saving: n / 100 })} />
        <p>{rupees(plan.takeHome - plan.spend)} of your take-home, on top of provident fund.</p>
      </Tile>

      <Tile title="What you want to drive">
        <Choice
          label="What you want to drive" min={148} value={input.car} onChange={(id) => set({ car: id })}
          items={CARS.map(({ id, name, blurb }) => ({ id, name, blurb, figure: about(travelCost(city, id, earners)), art: <CarArt id={id} /> }))}
        />
        <p className="note">
          {car.upfront > 0
            ? <>Monthly cost with a five-year loan at 9%, fuel for 900 km, insurance and service. You also pay about {short(car.upfront)} up front.</>
            : <>Monthly cost of travel passes and a few cab rides.</>}
        </p>
      </Tile>

      <Tile title={`Home in ${city.name}`} span={6}>
        <Choice
          label="Home size" snug value={input.home} onChange={(home) => set({ home })}
          items={HOMES.map(({ id, name }) => ({ id, name, figure: about(rent(city, id, input.neighbourhood)), art: <PlanArt id={id} /> }))}
        />
        <p className="note">Monthly rent with maintenance.</p>
      </Tile>

      <Tile title="Neighbours and area" span={6}>
        <Choice
          label="Neighbours and area" min={190} value={input.neighbourhood} onChange={(neighbourhood) => set({ neighbourhood })}
          items={NEIGHBOURHOODS.map(({ id, name, blurb }) => ({ id, name, blurb, figure: about(rent(city, input.home, id)) }))}
        />
      </Tile>
    </>
  )
}

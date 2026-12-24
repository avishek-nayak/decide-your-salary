import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { DEFAULTS } from './lib/plan'
import { lpa, rupees } from './lib/format'
import { STEPS, useInputs, useStep, type StepId, type StepProps } from './state'
import { CityLife } from './steps/CityLife'
import { Family } from './steps/Family'
import { Lifestyle } from './steps/Lifestyle'
import { Salary } from './steps/Salary'
import { Schooling } from './steps/Schooling'
import { Sources } from './steps/Sources'
import { Work } from './steps/Work'

const VIEWS: Record<StepId, { title: string; View: (props: StepProps) => React.ReactNode }> = {
  work: { title: 'What do you do, and where?', View: Work },
  family: { title: 'Who does this salary look after?', View: Family },
  life: { title: 'How do you want to live?', View: Lifestyle },
  children: { title: 'What do your children need?', View: Schooling },
  city: { title: 'What is the city like to live in?', View: CityLife },
  salary: { title: 'Is the salary worth it?', View: Salary },
}

/** Lets each tile's border light up near the cursor. */
function glow(e: React.PointerEvent<HTMLElement>) {
  const tile = (e.target as HTMLElement).closest<HTMLElement>('.tile')
  if (!tile) return
  const r = tile.getBoundingClientRect()
  tile.style.setProperty('--x', `${e.clientX - r.left}px`)
  tile.style.setProperty('--y', `${e.clientY - r.top}px`)
}

export function App() {
  const { input, set, plan } = useInputs()
  const { step, go } = useStep()
  const at = STEPS.findIndex((s) => s.id === step)
  const next = STEPS[at + 1]
  const back = STEPS[at - 1]
  const { title, View } = VIEWS[step]
  const nav = useRef<HTMLElement>(null)

  // On a phone the tabs scroll sideways, so keep the current one in sight.
  useEffect(() => {
    const tab = nav.current?.querySelector<HTMLElement>('[aria-current]')
    if (tab) nav.current!.scrollTo({ left: tab.offsetLeft - nav.current!.clientWidth / 2 + tab.offsetWidth / 2 })
  }, [step])

  return (
    <>
      <header>
        <a className="brand" href="#work">Decide your salary</a>
        <nav aria-label="Steps" ref={nav}>
          {STEPS.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} aria-current={s.id === step ? 'step' : undefined} className={i < at ? 'done' : ''}
              onClick={(e) => { e.preventDefault(); go(s.id) }}>{s.name}</a>
          ))}
        </nav>
      </header>

      <main onPointerMove={glow}>
        <h1>{title}</h1>
        <div className="bento" key={step}>
          <View input={input} plan={plan} set={set} go={go} />
        </div>
      </main>

      <div className="dock">
        <div className="dock-inner">
          {back && <button type="button" className="ghost icon" aria-label={`Back to ${back.name}`} onClick={() => go(back.id)}><ArrowLeft size={18} /></button>}
          <p aria-live="polite">
            <b>₹{lpa(plan.target)} L</b>
            <span>a year pays for this life<em>, {rupees(plan.takeHome)} a month in hand</em></span>
          </p>
          {next
            ? <button type="button" className="primary" onClick={() => go(next.id)}>{next.id === 'salary' ? 'See your salary' : next.name} <ArrowRight size={18} /></button>
            : <button type="button" className="ghost" onClick={() => { set(DEFAULTS); go('work') }}>Start over</button>}
        </div>
      </div>

      <Sources />
    </>
  )
}

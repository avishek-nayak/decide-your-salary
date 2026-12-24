import { useCallback, useEffect, useMemo, useState } from 'react'
import { DEFAULTS, makePlan, type Inputs, type Plan } from './lib/plan'

export const STEPS = [
  { id: 'work', name: 'Work' },
  { id: 'family', name: 'Family' },
  { id: 'life', name: 'Lifestyle' },
  { id: 'children', name: 'Children' },
  { id: 'city', name: 'City' },
  { id: 'salary', name: 'Salary' },
] as const
export type StepId = (typeof STEPS)[number]['id']

export interface StepProps {
  input: Inputs
  plan: Plan
  set: (change: Partial<Inputs>) => void
  go: (step: StepId) => void
}

const KEY = 'decide-your-salary:v1'

function load(): Inputs {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return saved && typeof saved === 'object' ? { ...DEFAULTS, ...saved } : DEFAULTS
  } catch {
    return DEFAULTS
  }
}

export function useInputs() {
  const [input, setInput] = useState(load)
  const set = useCallback((change: Partial<Inputs>) => setInput((old) => ({ ...old, ...change })), [])
  const plan = useMemo(() => makePlan(input), [input])
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(input))
    } catch {
      // Private browsing or a full store: the page still works, it just forgets.
    }
  }, [input])
  return { input, set, plan }
}

const readStep = (): StepId => STEPS.find((s) => s.id === location.hash.slice(1))?.id ?? 'work'

export function useStep() {
  const [step, setStep] = useState(readStep)
  useEffect(() => {
    const onHash = () => setStep(readStep())
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])
  const go = useCallback((next: StepId) => {
    location.hash = next
    scrollTo({ top: 0 })
  }, [])
  return { step, go }
}

import type { CarId, HomeId } from '../data/options'

const BODY: Record<Exclude<CarId, 'none' | 'bike'>, { shell: string; glass: string; wheels: [number, number] }> = {
  hatch: {
    shell: 'M7 33C6 25 13 22 27 20L39 9C42 7 46 6 51 6H78C86 6 92 12 96 20L104 22C110 23 112 27 112 33Z',
    glass: 'M33 20 43 11C45 10 48 9 52 9H60V20ZM64 9H78C83 9 87 14 90 20H64Z',
    wheels: [30, 91],
  },
  suv: {
    shell: 'M7 33 8 20C9 18 21 17 30 16L41 5C43 3 46 3 50 3H92C97 3 100 6 102 12L107 16C112 17 113 21 113 33Z',
    glass: 'M37 16 45 7C46 6 48 6 51 6H62V16ZM66 6H90C94 6 96 10 98 16H66Z',
    wheels: [29, 92],
  },
  ev: {
    shell: 'M7 33 8 20C9 18 21 17 30 16L41 5C43 3 46 3 50 3H92C97 3 100 6 102 12L107 16C112 17 113 21 113 33Z',
    glass: 'M37 16 45 7C46 6 48 6 51 6H62V16ZM66 6H90C94 6 96 10 98 16H66Z',
    wheels: [29, 92],
  },
  mpv: {
    shell: 'M4 33C4 24 9 20 22 17L38 5C41 3 45 3 50 3H98C104 3 108 8 110 16L115 20 116 33Z',
    glass: 'M31 17 43 8C45 6 48 6 51 6H57V17ZM61 6H80V17H61ZM84 6H97C102 6 104 10 106 17H84Z',
    wheels: [27, 95],
  },
  luxury: {
    shell: 'M3 33C3 26 9 23 30 20C38 13 46 9 56 9H70C80 9 88 14 95 19C107 20 116 21 117 27V33Z',
    glass: 'M37 20C43 15 49 12 57 12H63V20ZM67 12H70C78 12 84 15 90 20H67Z',
    wheels: [27, 95],
  },
}

export function CarArt({ id }: { id: CarId }) {
  if (id === 'none') {
    return (
      <svg viewBox="0 0 120 42" className="car">
        <path className="shell" d="M8 8C8 5 10 3 13 3H98C108 3 113 12 114 24V33H8Z" />
        <path className="glass" d="M14 9H32V20H14ZM36 9H54V20H36ZM58 9H76V20H58ZM80 9H97C102 9 105 14 106 20H80Z" />
        <path className="rail" d="M4 39H116" />
        <circle className="wheel" cx="28" cy="34" r="4" /><circle className="wheel" cx="92" cy="34" r="4" />
      </svg>
    )
  }
  if (id === 'bike') {
    return (
      <svg viewBox="0 0 120 42" className="car">
        <path className="shell" d="M36 30C35 20 41 15 52 16H64C67 16 69 19 69 23H76L82 7H76V3H87L93 27 86 29 83 25 78 32H52Z" />
        <circle className="wheel" cx="42" cy="32" r="8" /><circle className="wheel" cx="91" cy="32" r="8" />
        <circle className="hub" cx="42" cy="32" r="3" /><circle className="hub" cx="91" cy="32" r="3" />
      </svg>
    )
  }
  const { shell, glass, wheels } = BODY[id]
  return (
    <svg viewBox="0 0 120 42" className="car">
      <path className="shell" d={shell} />
      <path className="glass" d={glass} />
      {wheels.map((x) => (
        <g key={x}><circle className="wheel" cx={x} cy="33" r="8" /><circle className="hub" cx={x} cy="33" r="3.2" /></g>
      ))}
      {id === 'ev' && <path className="bolt" d="M61 19 53 27H59L57 32 66 24H60Z" />}
    </svg>
  )
}

type Room = [x: number, y: number, w: number, h: number, bedroom?: boolean]
const PLANS: Record<HomeId, Room[]> = {
  one: [[30, 4, 28, 20], [30, 26, 28, 18, true], [60, 4, 18, 18], [60, 24, 18, 20]],
  two: [[20, 4, 34, 22], [20, 28, 24, 16, true], [46, 28, 26, 16, true], [56, 4, 16, 22], [74, 4, 16, 14], [74, 20, 16, 24]],
  three: [[12, 4, 36, 22], [12, 28, 22, 16, true], [36, 28, 22, 16, true], [50, 4, 20, 22], [72, 4, 24, 18, true], [60, 28, 10, 16], [72, 24, 24, 20]],
  villa: [[4, 4, 34, 24], [4, 30, 22, 14, true], [28, 30, 22, 14, true], [40, 4, 22, 24], [64, 4, 20, 18, true], [52, 30, 10, 14], [64, 24, 20, 20, true], [86, 4, 18, 40]],
}

/** Little floor plans, bedrooms filled in. */
export function PlanArt({ id }: { id: HomeId }) {
  return (
    <svg viewBox="0 0 108 48" className="plan">
      {PLANS[id].map(([x, y, w, h, bedroom], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="1.5" className={bedroom ? 'bedroom' : id === 'villa' && x === 86 ? 'garden' : ''} />
      ))}
    </svg>
  )
}

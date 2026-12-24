export const SECTORS = [
  { id: 'it', name: 'IT and software', noun: 'IT and software' },
  { id: 'bfsi', name: 'Banking and finance', noun: 'banking and finance' },
  { id: 'chem', name: 'Chemicals', noun: 'chemicals' },
  { id: 'pharma', name: 'Pharma and biotech', noun: 'pharma and biotech' },
  { id: 'auto', name: 'Automotive', noun: 'automotive' },
  { id: 'mfg', name: 'Engineering and manufacturing', noun: 'engineering and manufacturing' },
  { id: 'textile', name: 'Textiles and apparel', noun: 'textile and apparel' },
  { id: 'health', name: 'Healthcare', noun: 'healthcare' },
  { id: 'media', name: 'Media and advertising', noun: 'media and advertising' },
  { id: 'logistics', name: 'Logistics and ports', noun: 'logistics and port' },
  { id: 'energy', name: 'Energy, metals and oil', noun: 'energy, metals and oil' },
  { id: 'edu', name: 'Education and research', noun: 'education and research' },
] as const

export type SectorId = (typeof SECTORS)[number]['id']

/** 0 to 5. An editorial rating of how deep the local job market is, not a headcount. */
export type Density = 0 | 1 | 2 | 3 | 4 | 5

export const DENSITY_LABEL: Record<Density, string> = {
  0: 'None to speak of',
  1: 'Very few',
  2: 'Some',
  3: 'Established',
  4: 'Strong',
  5: 'National hub',
}

/** Rule of thumb: more rival employers nearby means more room above your target. */
export const ASK_MARGIN: Record<Density, number> = {
  0: 0.03,
  1: 0.05,
  2: 0.08,
  3: 0.12,
  4: 0.15,
  5: 0.2,
}

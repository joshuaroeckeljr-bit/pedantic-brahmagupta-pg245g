export const SECTION_WEIGHTS = {
  'Diagnostic Thinking': 30,
  'Safety Judgment': 20,
  'Technical Fundamentals': 20,
  'Customer Communication': 15,
  Documentation: 15,
} as const;

export type Section = keyof typeof SECTION_WEIGHTS;

export function calculateWeightedScore(rows:{section:Section; points:number; max:number}[]) {
  const grouped = rows.reduce((acc, row) => {
    acc[row.section] ??= { points: 0, max: 0 };
    acc[row.section].points += row.points;
    acc[row.section].max += row.max;
    return acc;
  }, {} as Record<Section, { points: number; max: number }>);

  let overall = 0;
  const sectionPercent: Partial<Record<Section, number>> = {};
  (Object.keys(SECTION_WEIGHTS) as Section[]).forEach((section) => {
    const g = grouped[section] || { points: 0, max: 0 };
    const pct = g.max ? (g.points / g.max) * 100 : 0;
    sectionPercent[section] = pct;
    overall += (pct / 100) * SECTION_WEIGHTS[section];
  });

  return { overall: Math.round(overall), sectionPercent };
}

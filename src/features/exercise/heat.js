/**
 * Total sets per muscle for entries with from <= day <= to (from = null means all time).
 * An entry with several muscles counts its sets for each of them.
 */
export function setsByMuscle(entries, from, to) {
  const out = {}
  for (const e of entries) {
    if ((from && e.day < from) || e.day > to) continue
    for (const m of e.muscles) out[m] = (out[m] || 0) + (Number(e.sets) || 1)
  }
  return out
}

/**
 * Heat 0..1 per muscle, relative to the most worked muscle (which gets 1).
 * Muscles with no sets are left out, so the map shows them as unworked.
 */
export function muscleHeat(sets) {
  const max = Math.max(0, ...Object.values(sets))
  const out = {}
  if (!max) return out
  for (const [m, s] of Object.entries(sets)) out[m] = s / max
  return out
}

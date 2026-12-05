/**
 * One-time data fixes for stored exercise data. Each fix runs once and is then
 * recorded in `exercise.fixes`, so a muscle the user adds back later is kept.
 */
const FIXES = {
  // Archer push-up used to list abs in the catalogue; strip it from old logs and favourites.
  "archer-no-abs": (x) => {
    const strip = (item) =>
      item.name === "Archer push-up" && item.muscles?.includes("abs")
        ? { ...item, muscles: item.muscles.filter((m) => m !== "abs") }
        : item
    return { ...x, entries: x.entries.map(strip), favorites: (x.favorites || []).map(strip) }
  },
}

/** Returns the exercise data with pending fixes applied, or null when nothing is pending. */
export function applyFixes(exercise) {
  const done = exercise.fixes || []
  const pending = Object.keys(FIXES).filter((id) => !done.includes(id))
  if (!pending.length) return null
  const fixed = pending.reduce((x, id) => FIXES[id](x), exercise)
  return { ...fixed, fixes: [...done, ...pending] }
}

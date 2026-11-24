import { describe, expect, it } from "vitest"
import { muscleHeat, setsByMuscle } from "./heat"

const entries = [
  { day: "2026-01-01", muscles: ["chest", "triceps"], sets: 3 },
  { day: "2026-11-20", muscles: ["chest"], sets: 4 },
  { day: "2026-11-24", muscles: ["abs"], sets: 2 },
  { day: "2026-11-25", muscles: ["quads"], sets: 5 },
]

describe("setsByMuscle", () => {
  it("counts all time up to today when from is null", () => {
    expect(setsByMuscle(entries, null, "2026-11-24")).toEqual({ chest: 7, triceps: 3, abs: 2 })
  })
  it("limits to a day range", () => {
    expect(setsByMuscle(entries, "2026-11-24", "2026-11-24")).toEqual({ abs: 2 })
  })
})

describe("muscleHeat", () => {
  it("scales against the most worked muscle", () => {
    expect(muscleHeat({ chest: 8, abs: 2 })).toEqual({ chest: 1, abs: 0.25 })
  })
  it("is empty with no sets", () => {
    expect(muscleHeat({})).toEqual({})
  })
})

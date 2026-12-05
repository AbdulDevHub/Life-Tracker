import { describe, expect, it } from "vitest"
import { applyFixes } from "./fixes"

const archer = { name: "Archer push-up", muscles: ["chest", "frontDelts", "triceps", "abs"] }
const pushup = { name: "Push-up", muscles: ["chest", "abs"] }

describe("applyFixes", () => {
  it("removes abs from Archer push-up entries and favourites only", () => {
    const out = applyFixes({ entries: [archer, pushup], favorites: [archer] })
    expect(out.entries[0].muscles).toEqual(["chest", "frontDelts", "triceps"])
    expect(out.entries[1].muscles).toEqual(["chest", "abs"])
    expect(out.favorites[0].muscles).toEqual(["chest", "frontDelts", "triceps"])
    expect(out.fixes).toContain("archer-no-abs")
  })

  it("runs only once", () => {
    expect(applyFixes({ entries: [archer], favorites: [], fixes: ["archer-no-abs"] })).toBeNull()
  })
})

import { describe, expect, it } from "vitest"
import { levelProgress } from "./xp"

describe("levelProgress", () => {
  const level = { index: 2, name: "Apprenti", xpFloor: 100, nextXp: 300 }

  it("vaut 0 au seuil du niveau", () => {
    expect(levelProgress(100, level)).toBe(0)
  })

  it("avance linéairement jusqu'au niveau suivant", () => {
    expect(levelProgress(200, level)).toBe(50)
  })

  it("reste entre 0 et 100", () => {
    expect(levelProgress(50, level)).toBe(0)
    expect(levelProgress(900, level)).toBe(100)
  })

  it("vaut 100 au niveau maximal", () => {
    expect(levelProgress(5000, { index: 6, name: "Maître", xpFloor: 3000, nextXp: null })).toBe(100)
  })
})

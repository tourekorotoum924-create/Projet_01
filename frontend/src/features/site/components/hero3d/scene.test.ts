import { describe, expect, it } from "vitest"
import { premiers } from "./scene"

describe("spirale de l'accueil", () => {
  it("repère les nombres premiers", () => {
    const p = premiers(30)
    const liste = p.flatMap((estPremier, n) => (estPremier ? [n] : []))
    expect(liste).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29])
  })
})

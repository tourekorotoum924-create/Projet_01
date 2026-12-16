import { describe, expect, it } from "vitest"
import { system } from "./index"

describe("thème Sira Mathlab", () => {
  it("expose les palettes de marque et d'XP", () => {
    expect(system.token("colors.brand.500")).toBe("#2b6cb0")
    expect(system.token("colors.xp.400")).toBe("#fbbf24")
  })
  it("définit les jetons sémantiques utilisés par colorPalette", () => {
    for (const name of ["solid", "contrast", "fg", "subtle", "muted", "emphasized", "focusRing"]) {
      expect(system.token(`colors.brand.${name}`)).toBeTruthy()
    }
  })
  it("n'utilise que des polices système", () => {
    expect(String(system.token("fonts.body"))).toMatch(/^system-ui/)
  })
})

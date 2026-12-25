import { describe, expect, it } from "vitest"
import { formatJoinCode, formatLastActivity, formatPercent } from "./status"

describe("classes : affichage", () => {
  it("coupe le code en deux pour le dicter", () => {
    expect(formatJoinCode("ABC123")).toBe("ABC-123")
    expect(formatJoinCode("ABCD")).toBe("ABCD")
  })

  it("dit depuis quand l'élève n'a rien fait", () => {
    const now = new Date(2026, 11, 20, 15)
    expect(formatLastActivity(null, now)).toBe("jamais")
    expect(formatLastActivity(new Date(2026, 11, 20, 8).toISOString(), now)).toBe("aujourd'hui")
    expect(formatLastActivity(new Date(2026, 11, 19, 23).toISOString(), now)).toBe("hier")
    expect(formatLastActivity(new Date(2026, 11, 12, 10).toISOString(), now)).toBe("il y a 8 jours")
  })

  it("affiche un tiret sans données", () => {
    expect(formatPercent(null)).toBe("—")
    expect(formatPercent(72.5)).toBe("72.5 %")
  })
})

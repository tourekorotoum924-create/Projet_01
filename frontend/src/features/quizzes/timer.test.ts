import { describe, expect, it } from "vitest"
import { formatClock, remainingMs } from "./timer"

describe("remainingMs", () => {
  it("vaut la durée complète juste après le départ", () => {
    // limite 10 min, le serveur est à 0, la réponse est reçue à t=1000 côté navigateur
    expect(remainingMs(600_000, 0, 1_000, 1_000)).toBe(600_000)
  })

  it("diminue avec le temps écoulé localement", () => {
    expect(remainingMs(600_000, 0, 1_000, 6_000)).toBe(595_000)
  })

  it("ne dépend pas du décalage entre l'horloge du navigateur et celle du serveur", () => {
    // horloge du navigateur très en avance : seul le temps écoulé compte
    const skewed = 9_000_000_000
    expect(remainingMs(600_000, 0, skewed, skewed + 5_000)).toBe(595_000)
  })

  it("devient négatif une fois le temps écoulé", () => {
    expect(remainingMs(600_000, 0, 0, 601_000)).toBe(-1_000)
  })
})

describe("formatClock", () => {
  it("affiche minutes et secondes", () => {
    expect(formatClock(65_000)).toBe("01:05")
    expect(formatClock(600_000)).toBe("10:00")
  })

  it("arrondit à la seconde supérieure", () => {
    expect(formatClock(59_001)).toBe("01:00")
  })

  it("ne descend jamais sous zéro", () => {
    expect(formatClock(0)).toBe("00:00")
    expect(formatClock(-5_000)).toBe("00:00")
  })
})

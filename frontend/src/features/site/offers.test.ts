import { describe, expect, it } from "vitest"
import { licenceQuote, perStudentPerMonth } from "./offers"

describe("devis de licence", () => {
  it("facture au moins le minimum de places", () => {
    expect(licenceQuote(12, 2500, 30)).toEqual({ seats: 30, total: 75000 })
    expect(licenceQuote(0, 2500, 30)).toEqual({ seats: 30, total: 75000 })
  })

  it("facture chaque élève au-delà du minimum", () => {
    expect(licenceQuote(120, 2500, 30)).toEqual({ seats: 120, total: 300000 })
    expect(licenceQuote(45.7, 2500, 30)).toEqual({ seats: 45, total: 112500 })
  })

  it("ramène le prix annuel à un mois d'année scolaire", () => {
    expect(perStudentPerMonth(2500)).toBe(250)
  })
})

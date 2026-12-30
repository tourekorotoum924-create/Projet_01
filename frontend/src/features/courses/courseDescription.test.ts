import { describe, expect, it } from "vitest"
import { firstSentence, parseCourseDescription } from "./courseDescription"

const TEXT = [
  "Niveau : avancé (classe de Terminale C)",
  "Durée estimée : environ 13 heures, avec les exercices",
  "",
  "Objectifs pédagogiques",
  "• Maîtriser la divisibilité.",
  "• Calculer des PGCD.",
  "",
  "Prérequis : calcul algébrique.",
  "",
  "Chaque chapitre contient des leçons. Le cours se termine par un examen.",
].join("\n")

describe("description d'un cours", () => {
  it("sépare niveau, durée, objectifs, prérequis et présentation", () => {
    expect(parseCourseDescription(TEXT)).toEqual({
      level: "avancé (classe de Terminale C)",
      duration: "environ 13 heures, avec les exercices",
      objectives: ["Maîtriser la divisibilité.", "Calculer des PGCD."],
      prerequisites: "calcul algébrique.",
      rest: "Chaque chapitre contient des leçons. Le cours se termine par un examen.",
    })
  })

  it("rend telle quelle une description libre", () => {
    expect(parseCourseDescription("Un cours sur les fractions.")).toEqual({
      level: null,
      duration: null,
      objectives: [],
      prerequisites: null,
      rest: "Un cours sur les fractions.",
    })
  })

  it("garde la première phrase pour le catalogue", () => {
    expect(firstSentence("Chaque chapitre contient des leçons. Le cours se termine.")).toBe(
      "Chaque chapitre contient des leçons.",
    )
  })
})

describe("repères du catalogue", () => {
  it("raccourcit la durée et le niveau", async () => {
    const { shortDuration, shortLevel, catalogueRank } = await import("./courseDescription")
    expect(shortDuration("environ 13 heures, avec les exercices")).toBe("13 h")
    expect(shortDuration(null)).toBeNull()
    expect(shortLevel("avancé (classe de Terminale C)")).toBe("Terminale C")
    expect(shortLevel("avancé, de la Terminale C à l'entrée en classes préparatoires")).toBe("Terminale C → prépa")
    expect(shortLevel("débutant")).toBeNull()
    expect(catalogueRank("Préparation aux concours des grandes écoles", null)).toBe(1)
    expect(catalogueRank("Algèbre : Terminale C", "classe de Terminale C")).toBe(0)
  })
})

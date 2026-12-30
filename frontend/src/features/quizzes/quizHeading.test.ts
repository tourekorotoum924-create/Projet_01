import { describe, expect, it } from "vitest"
import { quizHeading } from "./quizHeading"

describe("titre d'un quiz", () => {
  it("nomme le chapitre à partir de la description et retire le seuil", () => {
    expect(quizHeading("Quiz : chapitre 1", "Divisibilité et division euclidienne. Seuil de réussite : 70 %.")).toEqual({
      title: "Quiz : Divisibilité et division euclidienne",
      eyebrow: "Chapitre 1",
      description: "",
    })
  })

  it("garde un titre déjà parlant", () => {
    expect(quizHeading("Examen final", "Tout le cours. Seuil de réussite : 70 %.")).toEqual({
      title: "Examen final",
      eyebrow: null,
      description: "Tout le cours.",
    })
  })

  it("garde le titre quand la description ne donne pas de sujet", () => {
    expect(quizHeading("Quiz : chapitre 2", "")).toEqual({ title: "Quiz : chapitre 2", eyebrow: null, description: "" })
  })
})

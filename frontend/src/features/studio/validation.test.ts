import { describe, expect, it } from "vitest"
import {
  cleanOptions,
  getQuestionError,
  getQuizError,
  nextOrder,
  parseOptionalInt,
} from "./validation"

const validQuestion = { question: "2 + 2 ?", options: ["3", "4"], correctAnswer: "4", points: 1 }

describe("getQuestionError", () => {
  it("accepte une question valide", () => {
    expect(getQuestionError(validQuestion)).toBeNull()
  })

  it("refuse un énoncé vide", () => {
    expect(getQuestionError({ ...validQuestion, question: "  " })).toContain("énoncé")
  })

  it("exige au moins 2 choix non vides", () => {
    expect(getQuestionError({ ...validQuestion, options: ["3", " ", ""] })).toContain("2 choix")
  })

  it("refuse les choix en double", () => {
    expect(getQuestionError({ ...validQuestion, options: ["4", "4 "] })).toContain("différents")
  })

  it("exige que la bonne réponse soit l'un des choix", () => {
    expect(getQuestionError({ ...validQuestion, correctAnswer: "5" })).toContain("bonne réponse")
  })

  it("exige des points entiers d'au moins 1", () => {
    expect(getQuestionError({ ...validQuestion, points: 0 })).toContain("points")
    expect(getQuestionError({ ...validQuestion, points: 1.5 })).toContain("points")
  })
})

describe("getQuizError", () => {
  const valid = { title: "Quiz 1", passingScore: 70, maxAttempts: 3, timeLimit: null }

  it("accepte un quiz valide, avec ou sans limite de temps", () => {
    expect(getQuizError(valid)).toBeNull()
    expect(getQuizError({ ...valid, timeLimit: 15 })).toBeNull()
  })

  it("borne le seuil de réussite entre 0 et 100", () => {
    expect(getQuizError({ ...valid, passingScore: 101 })).toContain("seuil")
    expect(getQuizError({ ...valid, passingScore: -1 })).toContain("seuil")
    expect(getQuizError({ ...valid, passingScore: 0 })).toBeNull()
  })

  it("exige au moins une tentative et un titre", () => {
    expect(getQuizError({ ...valid, maxAttempts: 0 })).toContain("tentative")
    expect(getQuizError({ ...valid, title: "" })).toContain("titre")
  })

  it("refuse une limite de temps nulle", () => {
    expect(getQuizError({ ...valid, timeLimit: 0 })).toContain("minute")
  })
})

describe("utilitaires", () => {
  it("cleanOptions retire les espaces et les lignes vides", () => {
    expect(cleanOptions([" a ", "", "  ", "b"])).toEqual(["a", "b"])
  })

  it("nextOrder", () => {
    expect(nextOrder([])).toBe(1)
    expect(nextOrder([1, 4, 2])).toBe(5)
  })

  it("parseOptionalInt", () => {
    expect(parseOptionalInt("")).toBeNull()
    expect(parseOptionalInt(" 12 ")).toBe(12)
  })

  it("une question numérique n'a pas de choix, mais une valeur attendue", () => {
    const base = { question: "PGCD(252, 198) ?", kind: "number" as const, options: [], points: 1 }
    expect(getQuestionError({ ...base, correctAnswer: "" })).toMatch(/valeur attendue/)
    expect(getQuestionError({ ...base, correctAnswer: "18" })).toBeNull()
  })
})

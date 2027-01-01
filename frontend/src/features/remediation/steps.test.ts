import { describe, expect, it } from "vitest"
import { planForQuiz, quizAccess, stepProgress } from "./steps"
import type { RemediationStep } from "./types"

const quizStep = (quizId: string): RemediationStep => ({
  key: "quiz",
  done: false,
  quizzes: [{ quizId, title: "Quiz", attemptsLeft: 2, maxAttempts: 3, unlock: null }],
})

describe("remédiation", () => {
  it("compte les étapes faites", () => {
    const steps: RemediationStep[] = [
      { key: "lesson", done: true, lessons: [] },
      { key: "practice", done: false, total: 2, solved: 1 },
      quizStep("z1"),
    ]
    expect(stepProgress({ steps })).toEqual({ done: 1, total: 3 })
  })

  it("retrouve le chapitre d'un quiz raté", () => {
    const plans = [{ id: "a", steps: [quizStep("z1")] }, { id: "b", steps: [quizStep("z2")] }]
    expect(planForQuiz(plans, "z2")?.id).toBe("b")
    expect(planForQuiz(plans, "inconnu")).toBeUndefined()
  })

  it("ouvre le quiz dès que l'entraînement a débloqué une tentative", () => {
    const quiz = { quizId: "z", title: "Quiz", attemptsLeft: 0, maxAttempts: 3 }
    expect(quizAccess({ ...quiz, attemptsLeft: 1, unlock: null })).toEqual({ open: true, text: "1 tentative restante" })
    expect(quizAccess({ ...quiz, unlock: "ready" }).open).toBe(true)
    expect(quizAccess({ ...quiz, unlock: "practice" })).toMatchObject({ open: false, text: expect.stringContaining("débloquer") })
    expect(quizAccess({ ...quiz, unlock: "teacher" })).toMatchObject({ open: false, text: expect.stringContaining("enseignant") })
  })
})

import type { RemediationPlan, StepKey } from "./types"

/** Intitulés des étapes, dans l'ordre du parcours. */
export const STEP_LABEL: Record<StepKey, string> = {
  lesson: "Relire la leçon",
  tutorial: "Revoir la méthode pas à pas",
  practice: "Refaire les questions ratées",
  quiz: "Repasser le quiz",
}

/** « 2 / 4 étapes » : étapes faites sur le total (la dernière, le quiz, se valide en le réussissant). */
export const stepProgress = (plan: Pick<RemediationPlan, "steps">): { done: number; total: number } => ({
  done: plan.steps.filter((s) => s.done).length,
  total: plan.steps.length,
})

/** Chapitre à retravailler qui contient ce quiz (pour le proposer juste après un quiz raté). */
export const planForQuiz = <T extends Pick<RemediationPlan, "steps">>(plans: T[], quizId: string): T | undefined =>
  plans.find((p) => p.steps.some((s) => s.key === "quiz" && s.quizzes.some((q) => q.quizId === quizId)))

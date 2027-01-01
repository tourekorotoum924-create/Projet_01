import type { RemediationPlan, RemediationQuiz, StepKey } from "./types"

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

/** Dernière étape : peut-on ouvrir le quiz, et que dire à l'élève de ses tentatives ? */
export const quizAccess = ({ attemptsLeft, unlock }: RemediationQuiz): { open: boolean; text: string } => {
  if (attemptsLeft > 0) {
    const s = attemptsLeft > 1 ? "s" : ""
    return { open: true, text: `${attemptsLeft} tentative${s} restante${s}` }
  }
  if (unlock === "ready") return { open: true, text: "Entraînement terminé : une nouvelle tentative est disponible" }
  if (unlock === "practice") {
    return { open: false, text: "Plus de tentative : réussis toutes les questions ratées ci-dessus pour en débloquer une." }
  }
  return { open: false, text: "Plus de tentative : demande à ton enseignant." }
}

/** Règles de validation du studio : miroir de ce qu'impose le backend (question_service, quiz_service). */

export interface QuestionDraft {
  question: string
  /** « number » : pas de choix, l'élève tape la valeur (18, 2/3, √2…) */
  kind?: "choice" | "number"
  options: string[]
  correctAnswer: string
  points: number
}

export interface QuizDraft {
  title: string
  passingScore: number
  maxAttempts: number
  timeLimit: number | null
  questionsPerAttempt?: number | null
}

export const cleanOptions = (options: string[]): string[] =>
  options.map((option) => option.trim()).filter((option) => option.length > 0)

export const getQuestionError = (draft: QuestionDraft): string | null => {
  if (!draft.question.trim()) return "Saisissez l'énoncé de la question."
  if (draft.kind === "number") {
    if (!draft.correctAnswer.trim()) return "Saisissez la valeur attendue (ex. 18, 2/3, sqrt(2))."
    if (!Number.isInteger(draft.points) || draft.points < 1) return "Les points doivent être un entier d'au moins 1."
    return null
  }

  const options = cleanOptions(draft.options)
  if (options.length < 2) return "Il faut au moins 2 choix de réponse."
  if (new Set(options).size !== options.length) return "Les choix de réponse doivent être tous différents."
  if (!options.includes(draft.correctAnswer.trim())) return "Choisissez la bonne réponse parmi les choix."
  if (!Number.isInteger(draft.points) || draft.points < 1) return "Les points doivent être un entier d'au moins 1."
  return null
}

export const getQuizError = (draft: QuizDraft): string | null => {
  if (!draft.title.trim()) return "Saisissez un titre."
  if (!Number.isInteger(draft.passingScore) || draft.passingScore < 0 || draft.passingScore > 100) {
    return "Le seuil de réussite doit être un entier entre 0 et 100."
  }
  if (!Number.isInteger(draft.maxAttempts) || draft.maxAttempts < 1) {
    return "Il faut autoriser au moins 1 tentative."
  }
  if (draft.timeLimit !== null && (!Number.isInteger(draft.timeLimit) || draft.timeLimit < 1)) {
    return "La limite de temps doit être d'au moins 1 minute."
  }
  const perAttempt = draft.questionsPerAttempt ?? null
  if (perAttempt !== null && (!Number.isInteger(perAttempt) || perAttempt < 1 || perAttempt > 50)) {
    return "Le nombre de questions par tentative doit être compris entre 1 et 50 (vide : toutes)."
  }
  return null
}

/** Prochain numéro d'ordre : 1 pour le premier élément, sinon le plus grand + 1. */
export const nextOrder = (orders: number[]): number =>
  orders.length === 0 ? 1 : Math.max(...orders) + 1

/** Texte d'un champ numérique vide = aucune valeur. */
export const parseOptionalInt = (text: string): number | null => {
  const trimmed = text.trim()
  return trimmed === "" ? null : Number(trimmed)
}

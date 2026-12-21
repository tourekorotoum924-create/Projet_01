import type { DonneesBrouillon } from "../../components/brouillon"

/** DraftResponse du backend (après conversion snake_case -> camelCase). */
export interface ServerDraft {
  questionId: string
  quizId: string
  data: DonneesBrouillon
  updatedAt: string
  /** Renseignés pour une copie figée au moment de l'envoi des réponses */
  attemptId?: string | null
  submittedAt?: string | null
}

export interface DraftSaved {
  questionId: string
  updatedAt: string | null
}

/** DraftStudentSummary : un élève qui a écrit au brouillon sur ce quiz. */
export interface DraftStudent {
  userId: string
  username?: string | null
  questions: number
  attempts: number
  updatedAt: string
}

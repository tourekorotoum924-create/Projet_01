/** Réponses de /api/remediation (après conversion snake_case -> camelCase). */

export type StepKey = "lesson" | "tutorial" | "practice" | "quiz"

export type RemediationStep =
  | { key: "lesson"; done: boolean; lessons: { id: string; title: string }[] }
  | { key: "tutorial"; done: boolean; tutorials: string[] }
  | { key: "practice"; done: boolean; total: number; solved: number }
  | {
      key: "quiz"
      done: boolean
      quizzes: { quizId: string; title: string; attemptsLeft: number; maxAttempts: number }[]
    }

export interface RemediationPlan {
  chapterId: string
  chapterTitle: string
  courseId: string
  courseTitle: string
  missedCount: number
  steps: RemediationStep[]
  nextStep: StepKey
  startedAt: string | null
}

export interface PracticeQuestion {
  id: string
  question: string
  kind?: "choice" | "number"
  options: string[]
  solved: boolean
}

export interface RemediationDetail extends RemediationPlan {
  practice: PracticeQuestion[]
}

export interface ResolvedChapter {
  chapterId: string
  chapterTitle: string
  courseId: string
  resolvedAt: string
}

export interface RemediationOverview {
  chapters: RemediationPlan[]
  resolved: ResolvedChapter[]
}

export interface PracticeResult {
  correct: boolean
  explanation: string | null
  wrongTries: number
  solved: number
  total: number
  practiceDone: boolean
}

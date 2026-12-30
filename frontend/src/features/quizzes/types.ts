/** QuizResponse du backend (après conversion snake_case -> camelCase). */
export interface Quiz {
  id: string
  lessonId: string
  title: string
  description: string
  passingScore: number // pourcentage requis
  timeLimit?: number | null // supposé en minutes
  maxAttempts: number
  /** Questions tirées au hasard à chaque tentative ; null : toutes les questions */
  questionsPerAttempt?: number | null
  active: boolean
  createdAt?: string | null
  updatedAt?: string | null
}

/**
 * Version "publique" d'une question : sans correct_answer ni explanation.
 * Le backend doit exposer ce schéma (QuestionPublic) sur /questions/quiz/{id}.
 */
export interface Question {
  id: string
  quizId: string
  question: string
  /** « choice » : QCM ; « number » : l'élève tape une valeur, corrigée par le serveur */
  kind?: "choice" | "number"
  options: string[]
  points: number
  order: number
  active: boolean
}

/** selectedAnswer = le texte de l'option choisie (comparé à correct_answer côté serveur). */
export interface AnswerDto {
  questionId: string
  selectedAnswer: string
}

export interface SubmitAttemptDto {
  quizId: string
  enrollmentId: string
  answers: AnswerDto[]
}

/** Correction d'une question : la bonne réponse et l'explication seulement quand le quiz est réussi. */
export interface QuestionCorrection {
  questionId: string
  question: string
  selectedAnswer: string | null
  isCorrect: boolean
  correctAnswer: string | null
  explanation: string | null
}

/** QuizAttemptResponse du backend. */
export interface QuizResult {
  id: string
  score: number
  maxScore: number
  percentage: number
  passed: boolean
  submittedAt: string
  attemptsUsed: number
  attemptsAllowed: number
  corrections: QuestionCorrection[]
}

/** Où en est l'élève sur un quiz, lu à l'ouverture de la page. */
export interface QuizStatus {
  attemptsUsed: number
  attemptsAllowed: number
  passed: boolean
  lastPercentage: number | null
  bestPercentage: number | null
  /** Plus de tentative tant que l'entraînement sur les erreurs n'est pas terminé */
  exhausted: boolean
  /** Entraînement terminé : la prochaine tentative est débloquée */
  practiceReady: boolean
}

/** Départ d'un quiz chronométré : l'heure limite est fixée par le serveur. */
export interface AttemptStart {
  attemptId: string
  quizId: string
  startedAt: string
  deadline: string | null
  timeLimit: number | null
  serverTime: string
}

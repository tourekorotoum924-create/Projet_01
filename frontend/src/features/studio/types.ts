/** Version complète d'une question (avec la bonne réponse) : réservée aux formateurs. */
export interface QuestionFull {
  id: string
  quizId: string
  question: string
  kind?: "choice" | "number"
  options: string[]
  correctAnswer: string
  explanation?: string | null
  points: number
  order: number
  active: boolean
}

export interface CreateQuestionDto {
  quizId: string
  question: string
  kind?: "choice" | "number"
  options: string[]
  correctAnswer: string
  explanation?: string
  points: number
  order: number
}

export interface CreateQuizDto {
  lessonId: string
  title: string
  description: string
  passingScore: number
  maxAttempts: number
  timeLimit: number | null
  questionsPerAttempt?: number | null
}

export interface UpdateQuizDto {
  id: string
  title?: string
  description?: string
  passingScore?: number
  maxAttempts?: number
  timeLimit?: number | null
  questionsPerAttempt?: number | null
  active?: boolean
}

/** Valeurs saisies dans le formulaire d'un quiz. */
export interface QuizFormValues {
  title: string
  description: string
  passingScore: number
  maxAttempts: number
  timeLimit: number | null
  /** Questions tirées au hasard à chaque tentative ; null : toutes */
  questionsPerAttempt: number | null
}

// --- Tableau de bord analytique ---
export interface CourseSummary {
  courseId: string
  title: string
  active: boolean
  archived: boolean
  enrolled: number
  completed: number
  completionRate: number
  averageScore: number | null
}

export interface ChapterStat {
  chapterId: string
  chapterTitle: string
  answered: number
  students: number
  successRate: number
}

export interface HardQuestion {
  questionId: string
  text: string
  answered: number
  errorRate: number
  lessonId: string
  lessonTitle: string
  chapterTitle: string
}

export interface QuizStat {
  quizId: string
  title: string
  attempts: number
  passRate: number
  averagePercentage: number | null
}

// Réussite d'un quiz question par question (studio)
export interface QuestionStatsRow {
  questionId: string
  answered: number
  correct: number
  unanswered: number
  successRate: number | null
  reliable: boolean
  topWrongAnswer: string | null
  topWrongCount: number
}

export interface QuizQuestionStats {
  attempts: number
  students: number
  questions: QuestionStatsRow[]
}

export interface CourseAnalytics {
  courseId: string
  title: string
  summary: CourseSummary | null
  chapters: ChapterStat[]
  hardestQuestions: HardQuestion[]
  quizzes: QuizStat[]
}

export interface Learner {
  enrollmentId: string
  username: string
  progress: number
  completed: boolean
  finalScore: number | null
  enrollmentDate: string
}

// --- Banque de questions et IA ---
export interface BankQuestion {
  id: string
  quizId: string
  quizTitle: string
  courseTitle: string
  question: string
  options: string[]
  correctAnswer: string
  explanation?: string | null
  points: number
}

export interface QuestionDraft {
  question: string
  options: string[]
  correctAnswer: string
  explanation?: string | null
}

export interface GenerateExercisesDto {
  topic: string
  level: string
  difficulty: "facile" | "moyenne" | "difficile"
  count: number
  lessonId?: string
}

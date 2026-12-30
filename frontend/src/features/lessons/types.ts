/** LessonResponse du backend (après conversion snake_case -> camelCase). */
export interface Lesson {
  id: string
  moduleId: string
  title: string
  content: string
  videoUrl: string | null
  duration: number // supposée en minutes
  createdAt: string
}

export interface CreateLessonDto {
  moduleId: string
  title: string
  content: string
  videoUrl?: string
  duration: number
}

export interface UpdateLessonDto {
  id: string
  title?: string
  content?: string
  /** null retire la vidéo */
  videoUrl?: string | null
  duration?: number
}

/** Ce qui valide une leçon, et où en est l'élève (GET /progress/lessons/{id}/status). */
export interface LessonStatus {
  completed: boolean
  /** « exercises » : validée par le serveur quand ses exercices guidés sont terminés ; « reading » : par la lecture */
  mode: "reading" | "exercises"
  /** temps minimal passé sur la page avant qu'une leçon à lire soit validée */
  readingSeconds: number
  exercises: { path: string; problemId: string; label: string; completed: boolean }[]
  /** progression du cours quand l'ouverture vient de valider la leçon */
  progress: number | null
}

export interface LessonCompletion {
  success: boolean
  progress: number
  completedLessons: number
  totalLessons: number
}

/** Liste d'un module : titres et durées seulement (contenu réservé aux inscrits). */
export interface LessonSummary {
  id: string
  moduleId: string
  title: string
  duration: number
  createdAt: string
}

/** Plan du cours : chapitres, leçons dans l'ordre et quiz rattaché à chaque leçon. */
export interface OutlineLesson {
  id: string
  title: string
  duration: number
  quiz: { id: string; title: string } | null
}

export interface OutlineModule {
  id: string
  title: string
  lessons: OutlineLesson[]
}

/** EnrollmentResponse du backend (après conversion snake_case -> camelCase). */
export interface Enrollment {
  id: string
  userId: string
  courseId: string
  status: string
  progress: number // 0 à 100
  completed: boolean
  certificateIssued: boolean
  finalScore?: number | null
  enrollmentDate: string
  completionDate?: string | null
}

/** Reprise d'un cours suivi (GET /progress/resume). */
export interface CourseResume {
  courseId: string
  enrollmentId: string
  /** première leçon du plan pas encore validée ; null quand toutes le sont */
  nextLesson: { id: string; title: string; chapter: string } | null
  lessonsDone: number
  lessonsTotal: number
  chaptersDone: number
  chaptersTotal: number
  completedLessonIds: string[]
}

/** Réponses de /api/classrooms (après conversion snake_case -> camelCase). */

export interface ClassroomCourse {
  id: string
  title: string
  active: boolean
  price: number
}

/** Vue enseignant : avec le code d'invitation. */
export interface Classroom {
  id: string
  name: string
  description: string
  teacherId: string
  archived: boolean
  courses: ClassroomCourse[]
  studentCount: number
  joinCode: string
  createdAt: string
}

export interface ClassroomStudent {
  userId: string
  username: string
  joinedAt: string
}

export interface ClassroomDetail extends Classroom {
  students: ClassroomStudent[]
}

/** Vue élève : sans le code, avec sa propre progression dans chaque cours. */
export interface StudentClassroom {
  id: string
  name: string
  description: string
  teacherName: string
  archived: boolean
  courses: (ClassroomCourse & { enrolled: boolean; progress: number })[]
  createdAt: string
}

export interface CreateClassroomDto {
  name: string
  description: string
  courseIds: string[]
}

export type UpdateClassroomDto = Partial<CreateClassroomDto> & { id: string; archived?: boolean }

export type StudentStatus = "struggling" | "inactive" | "not_started" | "ok"

export interface DashboardStudent {
  userId: string
  username: string
  joinedAt: string
  courses: { courseId: string; enrolled: boolean; progress: number; completed: boolean; finalScore: number | null }[]
  averageProgress: number | null
  quizAttempts: number
  quizzesPassed: number
  averageQuizScore: number | null
  lastActivity: string | null
  reworkChapters: { chapterId: string; chapterTitle: string }[]
  /** Quiz dont toutes les tentatives sont utilisées sans réussite : l'enseignant peut en rendre une */
  blockedQuizzes?: { quizId: string; title: string; attemptsUsed: number }[]
  /** Exercices guidés : terminés, commencés, réponses montrées (« Voir la réponse ») */
  guided?: { done: number; started: number; shown: number; lastAt: string | null } | null
  status: StudentStatus
}

export interface ClassroomDashboard {
  id: string
  name: string
  courses: ClassroomCourse[]
  summary: {
    students: number
    activeRecently: number
    averageProgress: number | null
    averageQuizScore: number | null
    struggling: number
    inactive: number
    notStarted: number
    toRework: number
  }
  students: DashboardStudent[]
  chapters: {
    chapterId: string
    chapterTitle: string
    courseId: string
    answered: number
    students: number
    successRate: number
  }[]
  hardestQuestions: {
    questionId: string
    text: string
    chapterTitle: string
    lessonTitle: string
    lessonId: string
    courseId: string
    answered: number
    errorRate: number
  }[]
}

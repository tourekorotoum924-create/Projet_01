/** Réponses de /gamification (après conversion snake_case -> camelCase). */
export interface LevelInfo {
  index: number
  name: string
  xpFloor: number
  nextXp: number | null
}

export interface BadgeInfo {
  code: string
  name: string
  description: string
  earned: boolean
  awardedAt: string | null
}

export interface GamificationProfile {
  xp: number
  level: LevelInfo
  rank: number | null
  stats: { lessons: number; quizzes: number; modules: number; courses: number; activeDays: number }
  badges: BadgeInfo[]
}

export type LeaderboardPeriod = "week" | "month" | "all"

export interface LeaderboardEntry {
  rank: number
  username: string
  xp: number
  level: string
  isMe: boolean
}

export interface Leaderboard {
  period: LeaderboardPeriod
  entries: LeaderboardEntry[]
  me: { rank: number; xp: number } | null
}

export interface WeakPoint {
  chapterId: string
  chapterTitle: string
  courseId: string
  courseTitle: string
  answered: number
  wrong: number
  errorRate: number
  stillWrong: number
  lessons: { id: string; title: string }[]
}

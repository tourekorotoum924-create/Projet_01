/** Réponses de /api/organizations (après conversion snake_case -> camelCase). */

export interface School {
  id: string
  name: string
  city: string
  seats: number
  licenceUntil: string | null
  licenceActive: boolean
  courses: { id: string; title: string }[]
  students: number
  teachers: number
  directors: number
  createdAt: string
}

export type OrgRole = "director" | "teacher" | "student"

export interface SchoolOverview extends School {
  members: {
    userId: string
    username: string
    name: string
    login: string
    orgRole: OrgRole
    /** temporary : mot de passe provisoire pas encore remplacé ; expired : provisoire expiré */
    password: "ok" | "temporary" | "expired"
    /** bilan du dimanche : invitation pas envoyée, en attente d'accord, actif, arrêté */
    parent: "not_invited" | "pending" | "active" | "stopped" | null
  }[]
  classrooms: { id: string; name: string; teacher: string; students: number }[]
  /** numéros de parents fournis par l'import, pas encore invités */
  parentsToInvite: number
}

export interface SchoolDto {
  name: string
  city: string
  seats: number
  licenceUntil: string | null
  courseIds: string[]
}

export interface ImportRow {
  line: number
  firstName: string
  lastName: string
  phone: string | null
  email: string | null
  classroom: string
  parentPhone: string | null
  errors: string[]
  action: "create" | "attach" | "already"
  existingUsername?: string
}

export interface ImportPreview {
  rows: ImportRow[]
  problems: string[]
  valid: boolean
  summary: { create: number; attach: number; already: number; errors: number; seatsLeft: number; parents: number }
}

export interface ImportResult {
  created: number
  attached: number
  classrooms: number
  credentialsCsv: string
}

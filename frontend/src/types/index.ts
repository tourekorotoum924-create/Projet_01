export type Role = "student" | "instructor" | "admin"

/** Utilisateur renvoyé par /auth/me, /auth/login et /users/ (SessionUserSchema / UserResponse). */
export interface User {
  id: string
  username: string
  /** absent pour un compte créé avec un numéro de téléphone */
  email?: string | null
  /** numéro vérifié, au format +223… */
  phone?: string | null
  /** numéro ajouté, en attente du code reçu par SMS */
  phonePending?: string | null
  role: Role
  roles: string[]
  active: boolean
  isVerified?: boolean
  /** double authentification activée sur le compte */
  twoFactorEnabled?: boolean
  /** administrateur connecté sans 2FA alors qu'elle est exigée : droits de formateur seulement */
  admin2faPending?: boolean
  /** mot de passe provisoire (compte créé par une école) : à remplacer avant tout */
  mustChangePassword?: boolean
  /** école sous licence à laquelle appartient le compte */
  organizationId?: string | null
  /** rôle dans l'école : direction, enseignant ou élève */
  orgRole?: "director" | "teacher" | "student" | null
  /** nom imprimé sur les attestations (liste des utilisateurs, administration) */
  fullName?: string | null
  createdAt?: string | null
  updatedAt?: string | null
}

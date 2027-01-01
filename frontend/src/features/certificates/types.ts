/** CertificateResponse du backend (après conversion snake_case -> camelCase). */
export interface Certificate {
  id: string
  userId: string
  courseId: string
  certificateNumber: string
  issuedAt: string
  courseTitle?: string | null
  /** null tant que l'élève n'a pas donné son nom complet */
  holderName?: string | null
}

export interface HolderName {
  fullName: string | null
  /** prénom et nom du fichier de l'école, pour préremplir le formulaire */
  suggestion: string | null
}

/** Vérification publique d'un numéro */
export interface CertificateCheck {
  valid: boolean
  certificateNumber: string
  courseTitle?: string | null
  holder?: string | null
  issuedAt: string
}

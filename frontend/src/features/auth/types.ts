/** Connexion par e-mail OU par numéro de téléphone */
export interface LoginDto {
  email?: string
  phone?: string
  /** identifiant d'un élève importé par son école */
  username?: string
  password: string
}

/** Le rôle n'est jamais envoyé : le serveur impose "student". E-mail OU téléphone. */
export interface RegisterDto {
  username: string
  email?: string
  phone?: string
  password: string
}

export interface RegisterResponse {
  success: boolean
  message: string
  userId?: string | null
  /** Inscription par téléphone : le compte s'ouvre avec le code reçu par SMS */
  phoneVerificationRequired?: boolean
  /** Numéro normalisé (+223…) */
  phone?: string | null
}

export interface PhoneStartResponse {
  success: boolean
  message: string
  phone?: string | null
}

export interface MessageResponse {
  success: boolean
  message: string
}

export interface ResetPasswordDto {
  token: string
  password: string
}

/** Réponse de la connexion : sans `user` tant que le code de double authentification manque */
export interface LoginResult {
  user: import("../../types").User | null
  twoFactorRequired: boolean
  challenge: string | null
}

export interface TwoFactorStatus {
  enabled: boolean
  recoveryCodesLeft: number
  required: boolean
}

export interface TwoFactorSetup {
  secret: string
  otpauthUri: string
}

export interface RecoveryCodes {
  success: boolean
  recoveryCodes: string[]
}

export interface LoginDto {
  email: string
  password: string
}

/** Le rôle n'est jamais envoyé : le serveur impose "student". */
export interface RegisterDto {
  username: string
  email: string
  password: string
}

export interface RegisterResponse {
  success: boolean
  message: string
  userId?: string | null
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

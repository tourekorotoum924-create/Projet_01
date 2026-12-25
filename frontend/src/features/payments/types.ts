/** PaymentResponse du backend (après conversion snake_case -> camelCase). */
export interface Payment {
  id: string
  /** "course" (achat d'un cours) ou "subscription" (abonnement mensuel) */
  kind: string
  courseId?: string | null
  amount: number
  method: string
  status: string
  transactionId: string
  paidAt: string | null
  /** Référence du transfert mobile, déclarée par l'acheteur (SMS de l'opérateur) */
  reference?: string | null
  payerPhone?: string | null
  declaredAt?: string | null
  provider?: string | null
  providerStatus?: string | null
}

/** Vue administrateur d'un paiement en attente. */
export interface PendingPayment extends Payment {
  userId: string
  username: string | null
  createdAt: string | null
}

export interface PaymentMethodInfo {
  value: string
  label: string
  /** Numéro marchand à créditer (absent pour un moyen générique) */
  number: string | null
}

export interface PaymentMethods {
  currency: string
  methods: PaymentMethodInfo[]
  /** Paiement en ligne (CinetPay) disponible */
  online: boolean
}

export interface DeclarePaymentDto {
  id: string
  reference: string
  payerPhone: string
}

/** Libellés des moyens connus du backend ; la liste proposée à l'achat vient de GET /payments/methods. */
export const PAYMENT_METHODS = [
  { value: "orange_money", label: "Orange Money" },
  { value: "moov_money", label: "Moov Money" },
  { value: "mobile_money", label: "Mobile money" },
  { value: "bank_transfer", label: "Virement bancaire" },
  { value: "card", label: "Carte bancaire" },
] as const

/** Le montant et l'utilisateur sont déterminés par le serveur. */
export interface CreatePaymentDto {
  courseId: string
  method: string
}

export interface Subscription {
  enabled: boolean
  active: boolean
  paidUntil: string | null
  price: number
  periodDays: number
}

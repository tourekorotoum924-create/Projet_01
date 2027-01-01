import type { FetchBaseQueryError } from "@reduxjs/toolkit/query"
import type { SerializedError } from "@reduxjs/toolkit"
import type { ApiErrorBody } from "./types"

/**
 * Messages du serveur traduits pour les élèves et les enseignants. Le serveur garde des messages
 * en anglais (journaux, tests) ; ceux que l'utilisateur peut voir sont traduits ici.
 */
const TRADUCTIONS: Record<string, string> = {
  // Téléphone
  "Phone not verified": "Ce numéro n'est pas encore confirmé : saisis le code reçu par SMS.",
  "Phone already exists": "Ce numéro est déjà utilisé par un autre compte.",
  "Add an email address before removing your phone":
    "Ajoute d'abord une adresse e-mail : sans elle, tu ne pourrais plus te connecter.",
  "No phone awaiting a code": "Aucun numéro n'attend de code.",
  // Connexion et compte
  "Invalid credentials": "Identifiant ou mot de passe incorrect.",
  "Account disabled": "Ce compte est désactivé. Contacte l'administrateur.",
  "Invalid or expired token": "Ce lien n'est plus valable. Demande-en un nouveau.",
  "Invalid token": "Ce lien n'est pas valable.",
  "Current password is incorrect": "Le mot de passe actuel est incorrect.",
  "Current password is required to change the e-mail address":
    "Saisis ton mot de passe actuel pour changer d'adresse e-mail.",
  "New password must be different": "Le nouveau mot de passe doit être différent de l'ancien.",
  "Password change required": "Choisis un nouveau mot de passe pour continuer.",
  "Temporary password expired": "Le mot de passe provisoire a expiré. Demande-en un nouveau.",
  "Two-factor already enabled": "La double authentification est déjà activée.",
  "Invalid two-factor code": "Code incorrect. Vérifie l'heure de ton téléphone et réessaie.",
  "Login expired, start again": "La connexion a expiré : recommence.",
  "Setup expired, start again": "La configuration a expiré : recommence.",
  "No email address": "Aucune adresse e-mail sur ce compte.",
  "Access token missing": "Ta session a expiré : reconnecte-toi.",
  "Refresh token missing": "Ta session a expiré : reconnecte-toi.",
  "Retry later": "Réessaie dans quelques instants.",
  // Cours, inscriptions, paiements
  "Already enrolled": "Tu es déjà inscrit à ce cours.",
  "Not enrolled": "Inscris-toi d'abord à ce cours.",
  "Enrollment required": "Inscris-toi d'abord à ce cours.",
  "Enrollment does not match this quiz": "Ce quiz n'appartient pas à ce cours.",
  "Payment required": "Ce cours est payant : règle-le d'abord ou prends un abonnement.",
  "This course is free: enroll directly": "Ce cours est gratuit : inscris-toi directement.",
  "Course already paid": "Ce cours est déjà payé.",
  "This transaction reference was already used": "Cette référence de paiement a déjà été utilisée.",
  "Amount mismatch": "Le montant payé ne correspond pas au prix.",
  "Subscriptions are not enabled": "Les abonnements ne sont pas encore ouverts.",
  "Subscription expired": "Ton abonnement a expiré.",
  "School licence expired": "La licence de ton établissement a expiré.",
  "The course is not completed": "Termine d'abord le cours pour obtenir l'attestation.",
  "Full name already set": "Ton nom est déjà enregistré. Pour le corriger, écris à l'administration.",
  "No certificate for this account": "Termine d'abord un cours pour obtenir une attestation.",
  // Quiz (anciens messages du serveur)
  "Maximum number of attempts reached":
    "Tu as utilisé toutes tes tentatives. Termine « À retravailler » pour en débloquer une.",
  "Time limit exceeded": "Temps écoulé : la réponse est arrivée après l'heure limite.",
  "Quiz has no questions": "Ce quiz n'a pas encore de questions.",
  // Enseignants et administration
  "Course is archived: restore it first": "Ce cours est archivé : restaure-le d'abord.",
  "Course has enrollments: deactivate it instead":
    "Des élèves suivent ce cours : désactive-le plutôt que de le supprimer.",
  "Cannot remove the last active administrator": "Impossible de retirer le dernier administrateur actif.",
  "A certificate was issued for this enrollment": "Une attestation a déjà été délivrée pour cette inscription.",
  "Invalid role": "Rôle invalide.",
  "Not found": "Introuvable.",
}

const CHAMPS: Record<string, string> = {
  email: "Adresse e-mail déjà utilisée",
  username: "Nom d'utilisateur déjà utilisé",
  phone: "Numéro déjà utilisé",
}

type Motif = [RegExp, (m: RegExpMatchArray) => string]

/** Messages construits par le serveur (« Course not found », « email already exists »…) */
const MOTIFS: Motif[] = [
  [/^\w+ not found$/, () => "Élément introuvable : il a peut-être été supprimé."],
  [/^(email|username|phone) already exists$/i, (m) => `${CHAMPS[m[1].toLowerCase()]} par un autre compte.`],
  [/^Payment is \w+$/, () => "Ce paiement n'est pas encore confirmé."],
  [/^Invalid ObjectId format$/, () => "Lien invalide."],
]

/** Messages de validation de Pydantic (formulaires) */
const VALIDATION: Motif[] = [
  [/^String should have at least (\d+) characters?$/, (m) => `Au moins ${m[1]} caractères.`],
  [/^String should have at most (\d+) characters?$/, (m) => `Au plus ${m[1]} caractères.`],
  [/^Field required$/, () => "Champ obligatoire."],
  [/^value is not a valid email address/, () => "Adresse e-mail invalide."],
]

const traduire = (message: string, motifs: Motif[] = MOTIFS): string => {
  if (TRADUCTIONS[message]) return TRADUCTIONS[message]
  for (const [motif, texte] of motifs) {
    const m = message.match(motif)
    if (m) return texte(m)
  }
  return message
}

export const getErrorMessage = (
  error: FetchBaseQueryError | SerializedError | undefined
): string => {
  if (!error) return ""

  if ("status" in error) {
    const data = error.data as ApiErrorBody | undefined
    if (typeof data?.detail === "string") return traduire(data.detail)
    if (Array.isArray(data?.detail)) {
      // Pydantic préfixe les messages des validateurs : « Value error, Numéro… »
      return data.detail.map((d) => traduire(d.msg.replace(/^Value error, /, ""), VALIDATION)).join(", ")
    }
    if (error.status === "FETCH_ERROR") return "Connexion impossible : vérifie ta connexion internet."
    if (error.status === 429) return "Trop de demandes d'un coup : réessaie dans une minute."
    return data?.message ?? `Erreur ${error.status}`
  }

  return error.message ?? "Erreur inconnue"
}

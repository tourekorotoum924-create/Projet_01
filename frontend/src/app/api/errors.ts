import type { FetchBaseQueryError } from "@reduxjs/toolkit/query"
import type { SerializedError } from "@reduxjs/toolkit"
import type { ApiErrorBody } from "./types"

/** Messages du serveur liés au téléphone, traduits pour les élèves */
const TRADUCTIONS: Record<string, string> = {
  "Phone not verified": "Ce numéro n'est pas encore confirmé : saisis le code reçu par SMS.",
  "Phone already exists": "Ce numéro est déjà utilisé par un autre compte.",
  "Add an email address before removing your phone":
    "Ajoute d'abord une adresse e-mail : sans elle, tu ne pourrais plus te connecter.",
  "No phone awaiting a code": "Aucun numéro n'attend de code.",
}

export const getErrorMessage = (
  error: FetchBaseQueryError | SerializedError | undefined
): string => {
  if (!error) return ""

  if ("status" in error) {
    const data = error.data as ApiErrorBody | undefined
    if (typeof data?.detail === "string") return TRADUCTIONS[data.detail] ?? data.detail
    if (Array.isArray(data?.detail)) {
      // Pydantic préfixe les messages des validateurs : « Value error, Numéro… »
      return data.detail.map((d) => d.msg.replace(/^Value error, /, "")).join(", ")
    }
    return data?.message ?? `Erreur ${error.status}`
  }

  return error.message ?? "Erreur inconnue"
}

import type { LicenceQuote } from "./types"

/** Devis annuel d'une licence d'école : le nombre de places facturées ne descend pas sous le minimum. */
export function licenceQuote(students: number, pricePerStudent: number, minSeats: number): LicenceQuote {
  const seats = Math.max(Math.floor(Number.isFinite(students) ? students : 0), minSeats)
  return { seats, total: seats * pricePerStudent }
}

/** Prix mensuel équivalent d'une licence, pour la comparer à l'abonnement (10 mois d'année scolaire). */
export const perStudentPerMonth = (pricePerStudent: number) => Math.round(pricePerStudent / 10)

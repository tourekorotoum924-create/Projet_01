// Types de l'exercice « Trouver la classe de a modulo n »

/** Méthode de calcul de la classe. */
export type ClassMethod = 'division' | 'formule' | 'equivalence'

/** Une valeur à classer et la réponse de l'élève ('' tant qu'il n'a rien choisi). */
export interface ClassModuloItem {
  value: number
  answer: string
}

/** Résultat de la correction d'une valeur. */
export interface ClassModuloResult {
  value: number
  answer: number
  expected: number
  ok: boolean
}

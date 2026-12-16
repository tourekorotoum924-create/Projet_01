// Types des outils de résolution de a·x ≡ b (mod n)
import type { EuclidResult } from './extended-euclid'

export type { EuclidResult, EuclidRow } from './extended-euclid'

export type MethodKey = 'euclid' | 'bruteforce'
export type SolveStatus = 'ok' | 'no-solution' | 'invalid-input'

/** Essai de la méthode par force brute : valeur de a·x mod n pour un x de 0 à n − 1. */
export type BruteForceStep = {
  x: number
  axModN: number
  match: boolean
}

export type SolveArgs = {
  a: number
  b: number
  n: number
  method: MethodKey
}

export type SolveResult = {
  status: SolveStatus
  /** d = pgcd(a, n) */
  gcd: number
  /** a et b ramenés dans [0, n − 1] */
  A: number
  B: number
  /** équation réduite a'·x ≡ b' (mod n') obtenue en divisant par d */
  reduced: { a: number; b: number; n: number }
  /** solution de l'équation réduite, dans [0, n' − 1] */
  solution: number | null
  /** toutes les solutions dans [0, n − 1] (d solutions) */
  solutions: number[]
  /** Euclide étendu sur (n', a') — méthode « euclid » */
  euclid?: EuclidResult
  /** essais x = 0 … n − 1 sur l'équation d'origine — méthode « bruteforce » */
  bruteForceSteps?: BruteForceStep[]
}

// Algorithme d'Euclide étendu avec la trace de chaque division (affichée par EuclidStepList).
import { mod } from './arith'

/** Une division de l'algorithme : r0 = q·r1 + rNext, et les coefficients de Bézout associés. */
export type EuclidRow = {
  q: number
  r0: number
  r1: number
  rNext: number
  s0: number
  s1: number
  sNext: number
  t0: number
  t1: number
  tNext: number
}

export type EuclidResult = {
  steps: EuclidRow[]
  /** pgcd(a, n), toujours ≥ 0 */
  gcd: number
  /** coefficients de Bézout : n·s + a·t = gcd */
  s: number
  t: number
  /** inverse de a modulo n dans [0, n − 1], ou null si pgcd ≠ 1 */
  inverse: number | null
}

/**
 * Euclide étendu sur (n, a). Convention : n·s + a·t = pgcd(n, a).
 * Le pgcd et les coefficients sont normalisés pour que pgcd ≥ 0, même si a < 0
 * (l'ancienne version renvoyait pgcd = −1 pour a = −1, n = 7, donc « pas d'inverse »).
 */
export const extendedEuclid = (a: number, n: number): EuclidResult => {
  let r0 = n
  let r1 = a
  let s0 = 1
  let s1 = 0
  let t0 = 0
  let t1 = 1
  const steps: EuclidRow[] = []

  while (r1 !== 0) {
    const q = Math.trunc(r0 / r1)
    const rNext = r0 - q * r1
    const sNext = s0 - q * s1
    const tNext = t0 - q * t1
    steps.push({ q, r0, r1, rNext, s0, s1, sNext, t0, t1, tNext })
    ;[r0, r1] = [r1, rNext]
    ;[s0, s1] = [s1, sNext]
    ;[t0, t1] = [t1, tNext]
  }

  const sign = r0 < 0 ? -1 : 1
  const gcd = sign * r0 + 0
  const s = sign * s0 + 0
  const t = sign * t0 + 0
  return { steps, gcd, s, t, inverse: gcd === 1 ? mod(t, n) : null }
}

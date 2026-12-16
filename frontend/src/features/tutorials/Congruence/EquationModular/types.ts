import type { LinearCongruence } from '../math/arith'

/** Équation a·x ≡ b (mod n) transmise à chaque méthode, avec sa résolution de référence. */
export interface EquationProps {
  a: number
  b: number
  n: number
  sol: LinearCongruence
}

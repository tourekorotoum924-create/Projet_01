// math/bruteforce-inverse.ts — recherche de l'inverse de a modulo n par essais x = 0 … n − 1.
import { mod } from './arith'

export const bruteForceInverse = (a: number, n: number): { inverse: number | null; tries: number[] } => {
  const tries: number[] = []
  for (let x = 0; x < n; x++) {
    tries.push(x)
    if (mod(a * x, n) === 1 % n) return { inverse: x, tries }
  }
  return { inverse: null, tries }
}

// Résolution de a·x ≡ b (mod n), avec la trace de la méthode choisie.
import { mod, solveLinearCongruence } from './arith'
import { extendedEuclid } from './extended-euclid'
import type { SolveArgs, SolveResult } from './types'

export const solveModular = ({ a, b, n, method }: SolveArgs): SolveResult => {
  if (![a, b, n].every(Number.isInteger) || n < 2) {
    return {
      status: 'invalid-input',
      gcd: NaN,
      A: NaN,
      B: NaN,
      reduced: { a: NaN, b: NaN, n: NaN },
      solution: null,
      solutions: [],
    }
  }

  const sol = solveLinearCongruence(a, b, n)
  const base = {
    gcd: sol.d,
    A: sol.A,
    B: sol.B,
    reduced: { a: sol.aR, b: sol.bR, n: sol.nR },
    solution: sol.x0 ?? null,
    solutions: sol.solutions,
    status: sol.solvable ? ('ok' as const) : ('no-solution' as const),
  }

  if (method === 'bruteforce') {
    // Les essais portent sur l'équation d'origine (A·x ≡ B mod n), comme on l'affiche.
    const bruteForceSteps = Array.from({ length: n }, (_, x) => {
      const axModN = mod(sol.A * x, n)
      return { x, axModN, match: axModN === sol.B }
    })
    return { ...base, bruteForceSteps }
  }

  return sol.solvable ? { ...base, euclid: extendedEuclid(sol.aR, sol.nR) } : base
}

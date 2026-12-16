import { describe, expect, it } from 'vitest'
import { backSubstitution, euclid, extendedTable, matrixSteps } from '../PGCD/Bezout/bezout'

const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y))

describe('Bézout : trois méthodes', () => {
  it('donnent toutes a·u + b·v = pgcd (a ≥ b, de 1 à 150)', () => {
    for (let a = 1; a <= 150; a++) {
      for (let b = 1; b <= a; b++) {
        const e = euclid(a, b)
        const g = gcd(a, b)
        expect(e.gcd).toBe(g)

        // Euclide étendu : chaque ligne vérifie r = a·u + b·v
        for (const row of extendedTable(e)) expect(a * row.u + b * row.v).toBe(row.r)
        const last = extendedTable(e).at(-1)!
        expect(last.r).toBe(g)

        // Remontée : chaque étape vérifie pgcd = x·r(i) + y·r(i+1), la dernière porte sur (a, b)
        const back = backSubstitution(e)
        for (const s of back) expect(s.coeffs[0] * e.rems[s.on[0]] + s.coeffs[1] * e.rems[s.on[1]]).toBe(g)
        expect(back.at(-1)!.on).toEqual([0, 1])

        // Matricielle : P·(a, b) = (pgcd, 0)
        const P = matrixSteps(e).at(-1)!.P
        expect(P[0][0] * a + P[0][1] * b).toBe(g)
        expect(P[1][0] * a + P[1][1] * b).toBe(0)
      }
    }
  })

  it('exemple du cours : 120 et 35', () => {
    const e = euclid(120, 35)
    expect(e.divisions.map((d) => [d.dividend, d.q, d.divisor, d.r])).toEqual([
      [120, 3, 35, 15],
      [35, 2, 15, 5],
      [15, 3, 5, 0],
    ])
    // 5 = 35 − 2×15 = 35 − 2×(120 − 3×35) = −2×120 + 7×35
    expect(backSubstitution(e).map((s) => s.coeffs)).toEqual([
      [1, -2],
      [-2, 7],
    ])
    expect(extendedTable(e).at(-1)).toMatchObject({ r: 5, u: -2, v: 7 })
    expect(matrixSteps(e).at(-1)!.P[0]).toEqual([-2, 7])
  })
})

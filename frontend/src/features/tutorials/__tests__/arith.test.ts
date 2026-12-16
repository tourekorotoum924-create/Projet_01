import { describe, expect, it } from 'vitest'
import {
  egcd,
  fastExpTrace,
  gcd,
  isPrime,
  mod,
  modInverse,
  modPow,
  solveLinearCongruence,
} from '../Congruence/math/arith'

const bigPow = (a: number, e: number, n: number) => {
  const r = BigInt(a) ** BigInt(e) % BigInt(n)
  return Number((r + BigInt(n)) % BigInt(n))
}

describe('mod / gcd', () => {
  it('mod renvoie un reste positif, sans −0', () => {
    expect(mod(-7, 5)).toBe(3)
    expect(Object.is(mod(-14, 7), 0)).toBe(true)
    expect(mod(5, -7)).toBe(5)
  })
  it('gcd', () => {
    expect(gcd(-6, 9)).toBe(3)
    expect(gcd(0, 7)).toBe(7)
  })
})

describe('egcd / modInverse (y compris avec des négatifs)', () => {
  it('vérifie Bézout pour tous les signes', () => {
    for (let a = -30; a <= 30; a++) {
      for (const b of [-17, -9, -1, 1, 4, 7, 12, 26]) {
        const [g, u, v] = egcd(a, b)
        expect(g).toBe(gcd(a, b))
        expect(a * u + b * v).toBe(g)
      }
    }
  })
  it('modInverse corrige les anciens cas faux', () => {
    expect(modInverse(-3, 7)).toBe(2)
    expect(modInverse(-4, 9)).toBe(2)
    expect(modInverse(5, -7)).toBe(3)
    expect(modInverse(6, 9)).toBeUndefined()
    for (let a = -50; a <= 50; a++) {
      const inv = modInverse(a, 11)
      if (mod(a, 11) === 0) expect(inv).toBeUndefined()
      else expect(mod(a * (inv as number), 11)).toBe(1)
    }
  })
})

describe('modPow / fastExpTrace', () => {
  it('concorde avec BigInt', () => {
    for (const [a, e, n] of [[2, 13, 7], [3, 13, 8], [7, 12, 7], [123456, 987654, 1000003], [5, 0, 9], [-2, 5, 7]]) {
      expect(modPow(a, e, n)).toBe(bigPow(a, e, n))
      expect(fastExpTrace(a, e, n).result).toBe(bigPow(a, e, n))
    }
    expect(modPow(5, 0, 1)).toBe(0)
  })
  it('une ligne par bit de l’exposant', () => {
    const { rows } = fastExpTrace(2, 13, 7) // 13 = 1101₂
    expect(rows.map((r) => r.bit)).toEqual([1, 0, 1, 1])
    expect(rows[0]).toMatchObject({ e: 13, r: 1, b: 2, nextR: 2, nextB: 4 })
  })
})

describe('isPrime', () => {
  it('reconnaît les premiers', () => {
    const primes = Array.from({ length: 50 }, (_, i) => i).filter(isPrime)
    expect(primes).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47])
  })
})

describe('solveLinearCongruence', () => {
  it('trouve exactement les solutions (comparaison par force brute)', () => {
    for (let n = 2; n <= 20; n++) {
      for (let a = -12; a <= 12; a++) {
        for (let b = -5; b <= 15; b++) {
          const brute = Array.from({ length: n }, (_, x) => x).filter((x) => mod(a * x - b, n) === 0)
          const s = solveLinearCongruence(a, b, n)
          expect([...s.solutions].sort((p, q) => p - q)).toEqual(brute)
          expect(s.solvable).toBe(brute.length > 0)
        }
      }
    }
  })
  it('2x ≡ 4 (mod 6) a deux solutions', () => {
    const s = solveLinearCongruence(2, 4, 6)
    expect(s.d).toBe(2)
    expect(s.solutions).toEqual([2, 5])
  })
})

describe('pow (affichage)', () => {
  it('écrit l’exposant en chiffres supérieurs', async () => {
    const { pow } = await import('../Congruence/math/arith')
    expect(pow(3, 13)).toBe('3¹³')
    expect(pow(-2, 5)).toBe('(-2)⁵')
  })
})

describe('extendedEuclid (trace) / solveModular / powerCycle', async () => {
  const { extendedEuclid } = await import('../Congruence/math/extended-euclid')
  const { solveModular } = await import('../Congruence/math/solve-modular')
  const { powerCycle, reduceExponent } = await import('../Congruence/math/arith')

  it('extendedEuclid : pgcd ≥ 0 et Bézout n·s + a·t = pgcd, même pour a < 0', () => {
    for (let a = -40; a <= 40; a++) {
      for (const n of [2, 7, 9, 12, 26]) {
        const r = extendedEuclid(a, n)
        expect(r.gcd).toBe(gcd(a, n))
        expect(n * r.s + a * r.t).toBe(r.gcd)
        if (r.gcd === 1) expect(mod(a * (r.inverse as number), n)).toBe(1)
        else expect(r.inverse).toBeNull()
      }
    }
    expect(extendedEuclid(-1, 7).inverse).toBe(6) // ancien bug : « pas d'inverse »
  })

  it('solveModular : toutes les solutions, quelle que soit la méthode', () => {
    for (let n = 2; n <= 15; n++) {
      for (let a = -10; a <= 10; a++) {
        for (let b = -4; b <= 12; b++) {
          const brute = Array.from({ length: n }, (_, x) => x).filter((x) => mod(a * x - b, n) === 0)
          for (const method of ['euclid', 'bruteforce'] as const) {
            const r = solveModular({ a, b, n, method })
            expect([...r.solutions].sort((p, q) => p - q)).toEqual(brute)
            expect(r.status).toBe(brute.length ? 'ok' : 'no-solution')
          }
        }
      }
    }
    expect(solveModular({ a: -1, b: 3, n: 7, method: 'euclid' }).solutions).toEqual([4])
    const bf = solveModular({ a: 2, b: 4, n: 6, method: 'bruteforce' }).bruteForceSteps!
    expect(bf.filter((s) => s.match).map((s) => s.x)).toEqual([2, 5])
    expect(bf[2].axModN).toBe(4) // 2·2 mod 6 = 4 (l'ancien affichage disait 2)
    expect(solveModular({ a: 3, b: 1, n: 1, method: 'euclid' }).status).toBe('invalid-input')
  })

  it('powerCycle + reduceExponent donnent a^p mod n', () => {
    expect(powerCycle(2, 7)).toEqual({ values: [1, 2, 4, 1], k0: 0, lambda: 3 })
    expect(powerCycle(2, 12)).toMatchObject({ k0: 2, lambda: 2 }) // 1,2,4,8,4
    for (let n = 2; n <= 30; n++) {
      for (let a = 0; a <= 12; a++) {
        const { values, k0, lambda } = powerCycle(a, n)
        for (const p of [0, 1, 5, 13, 100, 12345]) {
          expect(values[reduceExponent(p, k0, lambda)]).toBe(modPow(a, p, n))
        }
      }
    }
  })
})

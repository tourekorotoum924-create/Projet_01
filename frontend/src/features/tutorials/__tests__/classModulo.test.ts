import { describe, expect, it } from 'vitest'
import {
  checkAnswers,
  explain,
  generateRandomValues,
  isValidModulo,
  mod,
} from '../Congruence/ClassModulo/utils'

describe('classe modulo n', () => {
  it('mod renvoie toujours un reste dans [0, n-1]', () => {
    expect(mod(-7, 5)).toBe(3)
    expect(mod(-23, 5)).toBe(2)
    expect(mod(47, 5)).toBe(2)
    expect(mod(-25, 5) === 0).toBe(true)
    for (let a = -60; a <= 60; a++) {
      const r = mod(a, 7)
      expect(r).toBeGreaterThanOrEqual(0)
      expect(r).toBeLessThan(7)
      expect((a - r) % 7 === 0).toBe(true)
    }
  })

  it('valide le modulo', () => {
    expect(isValidModulo(5)).toBe(true)
    expect([0, 1, 1.5, Number.NaN, 21].some(isValidModulo)).toBe(false)
  })

  it('génère des valeurs dans l’intervalle, sans réponse', () => {
    const vals = generateRandomValues(50, -10, 10)
    expect(vals).toHaveLength(50)
    expect(vals.every((v) => v.value >= -10 && v.value <= 10 && v.answer === '')).toBe(true)
  })

  it('corrige les réponses', () => {
    const res = checkAnswers(
      [
        { value: -7, answer: '3' },
        { value: 12, answer: '1' },
        { value: -25, answer: '0' },
      ],
      5,
    )
    expect(res.map((r) => r.ok)).toEqual([true, false, true])
    expect(res[1].expected).toBe(2)
  })

  it('explique les trois méthodes et aboutit à la bonne classe', () => {
    expect(explain(-23, 5, 'division').at(-1)).toContain('-23 ≡ 2 [5]')
    expect(explain(-23, 5, 'division')).toContain('-23 = 5 × (-5) + 2, et 0 ≤ 2 < 5, donc -23 ≡ 2 [5].')
    expect(explain(-7, 5, 'formule')[0]).toContain('-7 % 5 = -2')
    expect(explain(-23, 5, 'equivalence')[1]).toBe('-23 → -18 → -13 → -8 → -3 → 2')
    expect(explain(47, 5, 'equivalence')[1]).toBe('47 → 42 → 37 → … → 7 → 2')
    expect(explain(3, 5, 'equivalence')[0]).toContain('déjà')
  })
})

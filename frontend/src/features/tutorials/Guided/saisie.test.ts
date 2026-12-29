import { describe, expect, it } from 'vitest'
import { evalNumber, parse, toTex } from './expr'
import { checkExpr, checkNumbers } from './types'

describe('saisies des élèves', () => {
  it('lit les espaces des milliers', () => {
    expect(evalNumber('1 000')).toBe(1000)
    expect(evalNumber('12 500')).toBe(12500)
    expect(evalNumber('1 000,5')).toBe(1000.5)
    expect(evalNumber('1 000 000')).toBe(1e6)
  })

  it('ignore la majuscule mise par le clavier du téléphone', () => {
    expect(evalNumber('Ln(5)')).toBeCloseTo(Math.log(5))
    expect(evalNumber('LN 5')).toBeCloseTo(Math.log(5))
    expect(evalNumber('Sqrt(2)')).toBeCloseTo(Math.SQRT2)
    expect(checkExpr('X^2', { kind: 'expr', variable: 'x', value: 'x^2', domain: [-3, 3] }).ok).toBe(true)
  })

  it('comprend la valeur absolue |…|', () => {
    expect(evalNumber('|−2|')).toBe(2)
    expect(evalNumber('2|1-3|')).toBe(4)
    expect(evalNumber('|1-3|+|2-5|')).toBe(5)
    expect(checkExpr('ln|x|', { kind: 'expr', variable: 'x', value: 'ln(x)', domain: [0.5, 4] }).ok).toBe(true)
    expect(toTex(parse('|x|', ['x']))).toContain('x')
    expect(() => parse('|x', ['x'])).toThrow()
  })

  it('signale une valeur trop arrondie au lieu de « ce n’est pas ça »', () => {
    const v = checkNumbers(['0,67'], ['2/3'])
    expect(v.ok).toBe(false)
    expect(v.ok ? '' : v.message).toMatch(/trop arrondie/)
    expect(checkNumbers(['0,6667'], ['2/3']).ok).toBe(true)
    const faux = checkNumbers(['0,5'], ['2/3'])
    expect(faux.ok ? '' : faux.message).toBe("Ce n'est pas ça.")
  })
})

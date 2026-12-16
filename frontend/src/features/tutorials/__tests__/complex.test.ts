import { describe, expect, it } from 'vitest'
import {
  c,
  classify,
  describe as describeT,
  expi,
  formatAngle,
  formatC,
  formatReal,
  mul,
  parseReal,
} from '../Complex/complex'

describe('écriture exacte', () => {
  it('réels', () => {
    expect(formatReal(-0.9999999999999999)).toBe('−1')
    expect(formatReal(-0)).toBe('0')
    expect(formatReal(0.5)).toBe('1/2')
    expect(formatReal(-2 / 3)).toBe('−2/3')
    expect(formatReal(Math.sqrt(3) / 2)).toBe('√3/2')
    expect(formatReal(Math.SQRT2)).toBe('√2')
    expect(formatReal(2 * Math.sqrt(3))).toBe('2√3')
    expect(formatReal(Math.PI)).toBe('3,142')
  })
  it('complexes', () => {
    expect(formatC(mul(expi(Math.PI / 2), c(1, 1)))).toBe('−1 + i') // l'ancien graphe affichait −0.9999999999999999
    expect(formatC(expi((2 * Math.PI) / 3))).toBe('−1/2 + (√3/2)i')
    expect(formatC(c(0, -1))).toBe('−i')
    expect(formatC(c(3, -2))).toBe('3 − 2i')
    expect(formatC(c(0, 0))).toBe('0')
  })
  it('angles', () => {
    expect(formatAngle(Math.PI / 2)).toBe('π/2')
    expect(formatAngle((-2 * Math.PI) / 3)).toBe('−2π/3')
    expect(formatAngle(Math.PI)).toBe('π')
    expect(formatAngle(-Math.PI)).toBe('π')
    expect(formatAngle((5 * Math.PI) / 2)).toBe('π/2')
  })
})

describe('saisie', () => {
  it('lit les écritures usuelles', () => {
    expect(parseReal('3')).toBe(3)
    expect(parseReal('−2,5')).toBe(-2.5)
    expect(parseReal('-1/2')).toBe(-0.5)
    expect(parseReal('√3/2')).toBeCloseTo(Math.sqrt(3) / 2)
    expect(parseReal('-2√3')).toBeCloseTo(-2 * Math.sqrt(3))
    expect(parseReal('sqrt2')).toBeCloseTo(Math.SQRT2)
    expect(parseReal('0.866')).toBeCloseTo(0.866)
  })
  it('refuse le reste', () => {
    for (const s of ['', '-', 'abc', '1/0', '√', '2x']) expect(parseReal(s)).toBeNull()
  })
})

describe('nature de z′ = az + b (exemples du cours)', () => {
  it('z′ = 2z : homothétie de centre O, rapport 2', () => {
    expect(describeT(classify(c(2), c(0)))).toBe("l'homothétie de centre Ω(0) et de rapport 2")
  })
  it('z′ = iz + 1 + i : rotation de centre i, angle π/2', () => {
    expect(describeT(classify(c(0, 1), c(1, 1)))).toBe("la rotation de centre Ω(i) et d'angle π/2")
  })
  it('z′ = (1 + i)z + 2 : similitude de centre 2i, rapport √2, angle π/4', () => {
    expect(describeT(classify(c(1, 1), c(2)))).toBe(
      'la similitude directe de centre Ω(2i), de rapport √2 et d\'angle π/4',
    )
  })
  it('translation, symétrie centrale, identité', () => {
    expect(classify(c(1), c(2, -1))).toMatchObject({ nature: 'translation' })
    expect(describeT(classify(c(-1), c(2, 4)))).toContain('rapport −1 (symétrie centrale)')
    expect(classify(c(1), c(0)).nature).toBe('identité')
  })
  it('le centre est bien fixe (tirages)', () => {
    for (let i = 0; i < 500; i++) {
      const a = c(Math.round(Math.random() * 6 - 3), Math.round(Math.random() * 6 - 3))
      const b = c(Math.round(Math.random() * 6 - 3), Math.round(Math.random() * 6 - 3))
      if ((a.re === 0 && a.im === 0) || (a.re === 1 && a.im === 0)) continue
      const { omega } = classify(a, b)
      const image = { re: a.re * omega!.re - a.im * omega!.im + b.re, im: a.re * omega!.im + a.im * omega!.re + b.im }
      expect(image.re).toBeCloseTo(omega!.re)
      expect(image.im).toBeCloseTo(omega!.im)
    }
  })
})

describe('transformations de l’explorateur', async () => {
  const { TRANSFORMS, DEFAULT_PARAMS, coefficients, writeAffine } = await import('../Complex/transforms')
  const { add, mul, sub } = await import('../Complex/complex')
  const pts = [c(3, 1), c(-2, 0.5), c(0, -4), c(1, 1)]

  it('l’écriture z′ = az + b donne la même image que la formule du cours', () => {
    for (const t of TRANSFORMS) {
      const co = coefficients(t.id, DEFAULT_PARAMS)
      if (!co) continue
      for (const z of pts) {
        const viaAB = add(mul(co.a, z), co.b)
        const direct = t.apply(z, DEFAULT_PARAMS)
        expect(viaAB.re).toBeCloseTo(direct.re)
        expect(viaAB.im).toBeCloseTo(direct.im)
      }
    }
  })

  it('symétrie axiale : les points de l’axe sont fixes, et elle est involutive', () => {
    const sym = TRANSFORMS.find((t) => t.id === 'symAxiale')!
    const p = { ...DEFAULT_PARAMS, omega: c(1, 2), theta: Math.PI / 4 }
    const onAxis = add(p.omega, mul(expi(p.theta), c(3)))
    expect(formatC(sub(sym.apply(onAxis, p), onAxis))).toBe('0')
    for (const z of pts) expect(formatC(sub(sym.apply(sym.apply(z, p), p), z))).toBe('0')
  })

  it('l’ancienne « symétrie oblique » a + conj(z − a) est la symétrie d’axe horizontal passant par a', () => {
    const sym = TRANSFORMS.find((t) => t.id === 'symAxiale')!
    const p = { ...DEFAULT_PARAMS, omega: c(1, 1), theta: 0 }
    expect(formatC(sym.apply(c(3, 2), p))).toBe('3') // comme l'ancien module : 3 + 2i ↦ 3
    expect(formatC(sym.apply(c(5, 1), p))).toBe('5 + i') // 5 + i est sur l'axe y = 1 : fixe
  })

  it('écrit z′ = az + b proprement', () => {
    expect(writeAffine(c(2), c(-1, -2))).toBe('z′ = 2z − 1 − 2i')
    expect(writeAffine(c(0, 1), c(1, 1))).toBe('z′ = iz + 1 + i')
    expect(writeAffine(c(1, 1), c(2))).toBe('z′ = (1 + i)z + 2')
    expect(writeAffine(c(-1), c(0), true)).toBe('z′ = −z̄')
    expect(writeAffine(c(1), c(0, -3))).toBe('z′ = z − 3i')
  })
})

describe('énoncés des steppers', async () => {
  const ex = await import('../Complex/exercises')
  const { classify: cl, formatC: f } = await import('../Complex/complex')

  it('exercices du cours : bonnes réponses', () => {
    const [e1, e2, e3] = ex.IMAGE_PRESETS
    expect(f(ex.imageOf(e1))).toBe('−1/2 + (√3/2)i') // corrigé : −1/2 + i√3/2
    expect(f(ex.imageOf(e2))).toBe('1 + 2i')
    expect(f(ex.imageOf(e3))).toBe('−1 − i')
    expect(f(ex.imageOf(ex.IMAGE_PRESETS[3]))).toBe('3 + 6i')
    expect(f(ex.imageOf(ex.IMAGE_PRESETS[4]))).toBe('−1 + 2i')
  })

  it('tirages « nature » : centre à coordonnées entières, nature cohérente', () => {
    for (let i = 0; i < 2000; i++) {
      const { a, b } = ex.randomNatureExercise()
      const k = cl(a, b)
      if (k.nature === 'translation' || k.nature === 'identité') continue
      expect(Number.isInteger(Math.round(k.omega!.re * 1e9) / 1e9)).toBe(true)
      expect(Number.isInteger(Math.round(k.omega!.im * 1e9) / 1e9)).toBe(true)
      expect(f(k.omega!)).not.toMatch(/[,/]/)
    }
  })

  it('tirages « image » : M ≠ Ω et l’image est bien calculée', () => {
    for (let i = 0; i < 2000; i++) {
      const e = ex.randomImageExercise()
      if (e.kind !== 'translation') expect(e.z.re !== e.omega.re || e.z.im !== e.omega.im).toBe(true)
      expect(f(ex.imageOf(e))).not.toMatch(/\d,\d{3}/) // toujours une écriture exacte
    }
  })
})

describe('valeurs mixtes (rotations de π/3, π/6)', () => {
  it('écriture et saisie', () => {
    expect(formatReal(-2 - Math.sqrt(3))).toBe('−2 − √3')
    expect(formatReal((1 - Math.sqrt(3)) / 2)).toBe('1/2 − √3/2')
    expect(parseReal('-2 - √3')).toBeCloseTo(-2 - Math.sqrt(3))
    expect(parseReal('1/2 − √3/2')).toBeCloseTo((1 - Math.sqrt(3)) / 2)
    expect(parseReal('3 + ')).toBeNull()
    for (let i = 0; i < 300; i++) {
      const x = Math.round(Math.random() * 10 - 5) / (1 + Math.floor(Math.random() * 2)) + (Math.round(Math.random() * 6 - 3) * Math.sqrt(3)) / 2
      expect(parseReal(formatReal(x))).toBeCloseTo(x) // ce qui est affiché se retape tel quel
    }
  })
})

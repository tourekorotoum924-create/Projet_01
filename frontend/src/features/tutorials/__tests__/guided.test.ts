import { describe, expect, it } from 'vitest'
import { GUIDED_PATHS } from '../catalog'
import { GUIDE_CONTENT } from '../Guided/content'
import { guidedJson } from '../Guided/content/export'
import { INDICES } from '../Guided/content/indices'
import { ERREURS } from '../Guided/content/erreurs'
import { ELEVES } from '../Guided/content/erreurs/outils'
import { compile, evalNumber, parse, toTex } from '../Guided/expr'
import { GENERATORS } from '../Guided/generators'

/** Sources du site (hors tests), lues comme texte par Vite. */
const SOURCES = import.meta.glob(['/src/**/*.{ts,tsx}', '!/src/**/*.test.{ts,tsx}', '!/src/**/__tests__/**'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>
import { checkExpr, checkNumbers, expected, type Problem } from '../Guided/types'

describe('lecteur d’expressions', () => {
  const cases: [string, number][] = [
    ['3', 3],
    ['-1/2', -0.5],
    ['√3/2', Math.sqrt(3) / 2],
    ['2√3', 2 * Math.sqrt(3)],
    ['sqrt(5)', Math.sqrt(5)],
    ['ln(7/3)/10', Math.log(7 / 3) / 10],
    ['1-e^(-2)', 1 - Math.exp(-2)],
    ['e^-2', Math.exp(-2)],
    ['0,75', 0.75],
    ['1,5×2', 3],
    ['2π/3', (2 * Math.PI) / 3],
    ['2pi/3', (2 * Math.PI) / 3],
    ['−3²', -9],
    ['(−3)²', 9],
    ['2^-1', 0.5],
    ['3^2-1', 8],
    ['ln 5', Math.log(5)],
    ['1/4', 0.25],
  ]
  it.each(cases)('%s', (input, value) => {
    expect(evalNumber(input)).toBeCloseTo(value, 12)
  })

  it('lit les expressions en x', () => {
    const f = compile('-7/(x-3)^2', 'x') as (x: number) => number
    expect(f(1)).toBeCloseTo(-7 / 4)
    const g = compile('3e^-2x', 'x') as (x: number) => number
    expect(g(1)).toBeCloseTo(3 * Math.exp(-2))
    const h = compile('x sin x + 2x²', 'x') as (x: number) => number
    expect(h(2)).toBeCloseTo(2 * Math.sin(2) + 8)
    const k = compile('xe^x', 'x') as (x: number) => number
    expect(k(1)).toBeCloseTo(Math.E)
  })

  it('refuse les écritures illisibles', () => {
    for (const bad of ['', '2+', '(1', '1)', 'y', 'sqrt', '2**3']) expect(evalNumber(bad)).toBeNull()
  })

  it('réécrit ce qu’il a lu en LaTeX', () => {
    expect(toTex(parse('e^-2x', ['x']))).toBe('e^{-2\\,x}')
    expect(toTex(parse('1/(x+1)', ['x']))).toBe('\\dfrac{1}{x + 1}')
  })
})

/** Chaque réponse attendue doit être lisible, et acceptée quand on la tape. */
function checkProblem(p: Problem) {
  expect(p.steps.length).toBeGreaterThan(0)
  for (const s of p.steps) {
    const a = s.answer
    if (a.kind === 'number') expect(checkNumbers([a.value], [a.value])).toEqual({ ok: true })
    if (a.kind === 'numbers') {
      expect(a.labels).toHaveLength(a.values.length)
      a.values.forEach(expected)
      expect(checkNumbers([...a.values].reverse(), a.values, a.unordered).ok || !a.unordered).toBe(true)
      expect(checkNumbers(a.values, a.values, a.unordered)).toEqual({ ok: true })
    }
    if (a.kind === 'complex') expect(checkNumbers([a.re, a.im], [a.re, a.im])).toEqual({ ok: true })
    if (a.kind === 'expr') expect(checkExpr(a.value, a)).toEqual({ ok: true })
    if (a.kind === 'choice') {
      expect(a.correct).toBeGreaterThanOrEqual(0)
      expect(a.correct).toBeLessThan(a.options.length)
      expect(new Set(a.options).size).toBe(a.options.length)
    }
  }
}

describe('contenu hors du site', () => {
  it('backend/app/data/guided_exercises.json est à jour (sinon : npm run export:guided)', async () => {
    // Lecture directe du fichier (il est hors du dossier du frontend, que Vite n'importe pas)
    const fs = await import(/* @vite-ignore */ ['node', 'fs'].join(':'))
    const file = new URL('../../../../../backend/app/data/guided_exercises.json', import.meta.url)
    expect(fs.readFileSync(file, 'utf-8')).toBe(guidedJson())
  })

  it("aucun fichier du site n'importe le contenu des exercices (il resterait en clair dans /assets)", () => {
    expect(Object.keys(SOURCES).length).toBeGreaterThan(50)
    const offenders = Object.entries(SOURCES)
      .filter(([file]) => !file.includes('/Guided/content/'))
      .filter(([, text]) => /from ['"][^'"]*(Guided\/content|\.\/content|\.\.\/content)['"/]/.test(text))
      .map(([file]) => file)
    expect(offenders).toEqual([])
  })

  it('chaque chapitre du catalogue a son contenu, et chaque générateur un chapitre', () => {
    expect(GUIDE_CONTENT.map((g) => g.path).sort()).toEqual([...GUIDED_PATHS].sort())
    for (const path of Object.keys(GENERATORS)) expect(GUIDED_PATHS).toContain(path)
  })
})

describe('indices des exercices guidés', () => {
  const steps = GUIDE_CONTENT.flatMap((g) => g.problems.flatMap((p) => p.steps.map((s, i) => ({ key: `${g.path}/${p.id}/${i}`, s }))))

  it('chaque étape à réponse a un indice (les démonstrations rédigées n’en ont pas besoin)', () => {
    expect(steps.filter(({ s }) => s.answer.kind !== 'reveal' && !s.hint).map(({ key }) => key)).toEqual([])
  })

  it('chaque indice désigne une étape qui existe (une étape déplacée ou supprimée laisse un indice orphelin)', () => {
    const keys = new Set(steps.map(({ key }) => key))
    expect(Object.keys(INDICES).filter((k) => !keys.has(k))).toEqual([])
  })

  it('un indice de indices/ ne recopie pas la réponse attendue (aucun palier de l’échelle)', () => {
    const leaks = steps.filter(({ key, s }) => {
      const found = INDICES[key]
      const rungs = typeof found === 'string' ? [found] : (found ?? [])
      if (!rungs.length || s.hint !== rungs[0]) return false
      const a = s.answer
      const values = a.kind === 'number' || a.kind === 'expr' ? [a.value] : a.kind === 'choice' ? [a.options[a.correct]] : []
      return rungs.some((r) => values.some((v) => v.length >= 3 && r.replace(/\s/g, '').includes(v.replace(/\s/g, ''))))
    })
    expect(leaks.map(({ key }) => key)).toEqual([])
  })

  it('une échelle d’indices donne le premier palier dans hint et les suivants dans moreHints', () => {
    const ladders = Object.entries(INDICES).filter(([, v]) => Array.isArray(v)) as [string, string[]][]
    expect(ladders.length).toBeGreaterThan(0)
    for (const [key, rungs] of ladders) {
      expect(rungs.length, key).toBeGreaterThanOrEqual(2)
      const step = steps.find((x) => x.key === key)!.s
      expect([step.hint, ...(step.moreHints ?? [])], key).toEqual(rungs)
    }
  })
})

describe('exercices « Trouve l’erreur »', () => {
  it('chaque chapitre en a un, placé après ses exercices et avant ses défis', () => {
    expect(Object.keys(ERREURS).sort()).toEqual(GUIDE_CONTENT.map((g) => g.path).sort())
    for (const g of GUIDE_CONTENT) {
      const ids = g.problems.map((p) => p.id)
      const at = ids.indexOf('erreur')
      expect(ids.filter((id) => id === 'erreur'), g.path).toHaveLength(1)
      expect(ids.slice(0, at).every((id) => id.startsWith('ex')), g.path).toBe(true)
      expect(ids.slice(at + 1).every((id) => ['bronze', 'argent', 'or'].includes(id)), g.path).toBe(true)
    }
  })

  it('une copie d’élève nommé, une première question « quelle ligne », des indices sans la réponse', () => {
    for (const [path, p] of Object.entries(ERREURS)) {
      expect(ELEVES.some((e) => p.statement.startsWith(e)), path).toBe(true)
      const lines = p.work!.split('\n')
      const first = p.steps[0].answer
      expect(first.kind === 'choice' && first.options.length === lines.length, path).toBe(true)
      p.steps.forEach((s, i) => {
        if (s.answer.kind === 'reveal') return
        expect(s.hint, `${path}/${i}`).toBeTruthy()
        const a = s.answer
        const values = a.kind === 'number' || a.kind === 'expr' ? [a.value] : a.kind === 'choice' ? [a.options[a.correct]] : []
        const rungs = [s.hint!, ...(s.moreHints ?? [])]
        const leak = rungs.some((r) => values.some((v) => v.length >= 3 && r.replace(/\s/g, '').includes(v.replace(/\s/g, ''))))
        expect(leak, `${path}/${i}`).toBe(false)
      })
    }
  })

  it('les élèves des copies changent d’un chapitre à l’autre (les six prénoms servent)', () => {
    const qui = new Set(Object.values(ERREURS).map((p) => ELEVES.find((e) => p.statement.startsWith(e))))
    expect(qui.size).toBe(ELEVES.length)
  })
})

describe('exercices guidés', () => {
  it('chemins uniques', () => {
    const paths = GUIDE_CONTENT.map((g) => g.path)
    expect(new Set(paths).size).toBe(paths.length)
  })

  for (const g of GUIDE_CONTENT) {
    describe(g.path, () => {
      it('exercices du cours cohérents', () => {
        const ids = g.problems.map((p) => p.id)
        expect(new Set(ids).size).toBe(ids.length)
        g.problems.forEach(checkProblem)
      })
      for (const gen of GENERATORS[g.path] ?? []) {
        it(`générateur « ${gen.label} »`, () => {
          for (let i = 0; i < 300; i++) {
            const p = gen.make()
            expect(p.label).toBe(gen.label)
            checkProblem(p)
            expect(p.statement).not.toMatch(/NaN|undefined|Infinity/)
            p.steps.forEach((s) => expect(s.explain + s.prompt).not.toMatch(/NaN|undefined|Infinity|\+-|--/))
          }
        })
      }
    })
  }
})

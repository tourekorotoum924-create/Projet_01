import { describe, expect, it } from 'vitest'
import katex from 'katex'
import { splitMath } from '../lessons/richContent'
import { checkExpr, checkNumbers, expected } from '../tutorials/Guided/types'
import { BAC_SUBJECTS, bacJson } from './content'
import { NOTION, PROGRAMME } from './programme'
import type { BacQuestion, BacSubject } from './types'

/** Sources du site (hors tests), lues comme texte par Vite. */
const SOURCES = import.meta.glob(['/src/**/*.{ts,tsx}', '!/src/**/*.test.{ts,tsx}', '!/src/**/__tests__/**'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const questions = (s: BacSubject) => s.parts.flatMap((p, i) => p.questions.map((q) => ({ part: i, q })))

/** Toutes les formules d'un texte compilent (KaTeX), et aucun $ n'est resté seul. */
function texErrors(text: string): string[] {
  const bad: string[] = []
  for (const line of text.split('\n')) {
    for (const seg of splitMath(line)) {
      if (seg.kind === 'text') {
        if (seg.value.includes('$')) bad.push(`$ seul : ${line}`)
        continue
      }
      try {
        katex.renderToString(seg.value, { throwOnError: true, strict: 'ignore' })
      } catch (e) {
        bad.push(`${String(e).slice(0, 90)} | ${seg.value}`)
      }
    }
  }
  return bad
}

function checkAnswer(q: BacQuestion) {
  const a = q.answer!
  if (a.kind === 'number') expect(checkNumbers([a.value], [a.value], false, q.exact)).toEqual({ ok: true })
  if (a.kind === 'numbers') {
    expect(a.labels).toHaveLength(a.values.length)
    a.values.forEach(expected)
    expect(checkNumbers(a.values, a.values, a.unordered, q.exact)).toEqual({ ok: true })
  }
  if (a.kind === 'complex') expect(checkNumbers([a.re, a.im], [a.re, a.im])).toEqual({ ok: true })
  if (a.kind === 'expr') expect(checkExpr(a.value, a)).toEqual({ ok: true })
  if (a.kind === 'choice') {
    expect(a.correct).toBeGreaterThanOrEqual(0)
    expect(a.correct).toBeLessThan(a.options.length)
    expect(new Set(a.options).size).toBe(a.options.length)
  }
  if (a.kind === 'reveal') throw new Error('une question sans réponse vérifiée n’a pas de champ answer')
}

describe('sujets de bac', () => {
  it('identifiants et numéros uniques, numérotés à partir de 1 sans trou', () => {
    const numbers = BAC_SUBJECTS.map((s) => s.number).sort((a, b) => a - b)
    expect(numbers).toEqual(numbers.map((_, i) => i + 1))
    expect(new Set(BAC_SUBJECTS.map((s) => s.id)).size).toBe(BAC_SUBJECTS.length)
  })

  describe.each(BAC_SUBJECTS.map((s) => [s.id, s] as const))('%s', (_id, s) => {
    it('barème : chaque partie vaut la somme de ses questions, le sujet vaut 20 ; épreuve de 2 h ou de 4 h', () => {
      for (const p of s.parts) {
        expect(p.questions.reduce((t, q) => t + q.points, 0), p.title).toBeCloseTo(p.points, 9)
        for (const q of p.questions) expect(q.points * 4, `${p.title} ${q.n}`).toBe(Math.round(q.points * 4)) // quarts de point
      }
      expect(s.parts.reduce((t, p) => t + p.points, 0)).toBe(20)
      expect([120, 240]).toContain(s.durationMin)
    })

    it('numéros de questions uniques dans chaque partie ; sous-titres placés sur une question', () => {
      for (const p of s.parts) {
        expect(new Set(p.questions.map((q) => q.n)).size, p.title).toBe(p.questions.length)
        for (const at of Object.keys(p.sections ?? {})) expect(Number(at)).toBeLessThan(p.questions.length)
      }
    })

    it('chaque question évalue au moins une notion du programme', () => {
      for (const { q } of questions(s)) {
        expect(q.notions.length, q.n).toBeGreaterThan(0)
        for (const n of q.notions) expect(NOTION[n], `${q.n} : ${n}`).toBeDefined()
      }
    })

    it('réponses vérifiées lisibles et acceptées ; chacune a des indices qui ne la recopient pas', () => {
      for (const { part, q } of questions(s)) {
        const key = `${s.parts[part].title} ${q.n}`
        expect(q.solution.trim(), key).not.toBe('')
        if (!q.answer) continue
        checkAnswer(q)
        expect(q.hints?.length, key).toBeGreaterThan(0)
        const a = q.answer
        const values = a.kind === 'number' || a.kind === 'expr' ? [a.value] : a.kind === 'choice' ? [a.options[a.correct]] : []
        for (const h of q.hints ?? []) {
          for (const v of values) if (v.length >= 3) expect(h.replace(/\s/g, ''), key).not.toContain(v.replace(/\s/g, ''))
        }
      }
    })

    it('toutes les formules s’affichent (KaTeX)', () => {
      const texts = s.parts.flatMap((p) => [
        p.intro,
        ...Object.values(p.sections ?? {}),
        ...p.questions.flatMap((q) => [
          q.text,
          q.solution,
          ...(q.hints ?? []),
          ...(q.answer?.kind === 'choice' ? q.answer.options : []),
          ...(q.answer?.kind === 'numbers' ? q.answer.labels : []),
          ...(q.answer?.kind === 'expr' && q.answer.label ? [q.answer.label] : []),
        ]),
      ])
      expect(texts.flatMap(texErrors)).toEqual([])
    })
  })

  it('couverture du programme : une fois la banque complète, chaque notion est travaillée dans au moins 5 sujets', () => {
    const count = Object.fromEntries(PROGRAMME.map((n) => [n.id, 0]))
    for (const s of BAC_SUBJECTS) for (const n of new Set(questions(s).flatMap(({ q }) => q.notions))) count[n]++
    if (BAC_SUBJECTS.length < 100) return
    expect(Object.entries(count).filter(([, c]) => c < 5)).toEqual([])
  })
})

describe('contenu hors du site', () => {
  it('backend/app/data/bac_subjects.json est à jour (sinon : npm run export:bac)', async () => {
    const fs = await import(/* @vite-ignore */ ['node', 'fs'].join(':'))
    const file = new URL('../../../../backend/app/data/bac_subjects.json', import.meta.url)
    expect(fs.readFileSync(file, 'utf-8')).toBe(bacJson())
  })

  it("aucun fichier du site n'importe les sujets (ils resteraient en clair dans /assets)", () => {
    const imports = (text: string) => [...text.matchAll(/from ['"]([^'"]+)['"]/g)].map((m) => m[1])
    const offenders = Object.entries(SOURCES)
      .filter(([file]) => !file.includes('/bac/content/'))
      .filter(([file, text]) =>
        imports(text).some((path) => path.includes('bac/content') || (file.includes('/features/bac/') && /^\.\.?\/content(\/|$)/.test(path))),
      )
      .map(([file]) => file)
    expect(offenders).toEqual([])
  })
})

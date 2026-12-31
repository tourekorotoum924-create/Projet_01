/**
 * Outils d'écriture des sujets de bac (content/sujets/*.ts). Ces fichiers ne sont jamais importés par le
 * site : `npm run export:bac` les écrit dans backend/app/data/bac_subjects.json (servi aux ayants droit).
 */
import type { Answer } from '../../tutorials/Guided/types'
import type { BacPart, BacQuestion, BacSubject, NotionId } from '../types'

export const L = String.raw

/* ---------- Réponses vérifiées (même format que les exercices guidés) ---------- */

/** Un nombre : valeur exacte (« 2/3 », « ln(5) ») ou décimale, à 0,2 % près. */
export const nb = (value: string | number): Answer => ({ kind: 'number', value: String(value) })

/** Plusieurs nombres, un champ chacun. */
export const nbs = (labels: string[], values: (string | number)[], unordered = false): Answer => ({
  kind: 'numbers',
  labels,
  values: values.map(String),
  unordered: unordered || undefined,
})

/** Une expression de la variable `variable`, comparée en plusieurs points de `domain`. */
export const expr = (value: string, opt: { variable?: string; domain?: [number, number]; label?: string; upToConstant?: boolean } = {}): Answer => ({
  kind: 'expr',
  variable: opt.variable ?? 'x',
  value,
  domain: opt.domain ?? [-3, 3],
  label: opt.label,
  upToConstant: opt.upToConstant,
})

/** Un complexe a + ib. */
export const cx = (re: string | number, im: string | number): Answer => ({ kind: 'complex', re: String(re), im: String(im) })

/** Un choix parmi des propositions ; `correct` à partir de 0. */
export const choix = (options: string[], correct: number): Answer => ({ kind: 'choice', options, correct })

/* ---------- Questions, parties, sujets ---------- */

interface QOpt {
  hints?: string[]
  answer?: Answer
  exact?: boolean
  solution: string
}

export const q = (n: string, points: number, notions: NotionId[], text: string, o: QOpt): BacQuestion => ({
  n,
  text,
  points,
  notions,
  ...(o.hints ? { hints: o.hints } : {}),
  ...(o.answer ? { answer: o.answer } : {}),
  ...(o.exact ? { exact: true } : {}),
  solution: o.solution,
})

export const partie = (title: string, points: number, intro: string, questions: BacQuestion[], sections?: Record<number, string>): BacPart => ({
  title,
  points,
  intro,
  questions,
  ...(sections ? { sections } : {}),
})

/** `durationMin` : 240 pour une épreuve complète (bac blanc), 120 pour une épreuve courte. */
export const sujet = (number: number, title: string, level: 1 | 2 | 3, parts: BacPart[], durationMin: 120 | 240 = 240): BacSubject => ({
  id: `bac-${String(number).padStart(3, '0')}`,
  number,
  title,
  durationMin,
  level,
  parts,
})

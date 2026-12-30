/**
 * Exercices guidés : un exercice du cours découpé en étapes que l'élève calcule, chacune vérifiée.
 * Le contenu (content/*.ts) n'est pas inclus dans le site : il est servi par l'API aux comptes connectés.
 * Seuls ce fichier, le lecteur d'expressions et les générateurs d'exercices au hasard sont dans le navigateur.
 * Les textes sont en LaTeX entre $…$ (rendus comme dans les leçons). Données pures.
 *
 * Les réponses attendues s'écrivent comme l'élève les taperait (« ln(7/3)/10 », « -7/(x-3)^2 ») :
 * elles passent par le même lecteur (expr.ts), ce que vérifie le test guides.test.ts.
 *
 * Réglage « valeur exacte » (`exact: true`) : une réponse numérique n'est acceptée que sous forme exacte
 * (ln 5, √2, 2/3…), pas en valeur approchée (1,609…), et la touche = de la calculatrice est désactivée.
 * Il se pose sur un chapitre (GuideContent), un exercice (Problem) ou une étape (Step, via les constructeurs :
 * num(…, { exact: true })) ; le réglage le plus précis l'emporte (une étape peut mettre `exact: false`).
 */
import { compile, evalNumber, simplificationIssue } from './expr'

export type Answer =
  /** un nombre (valeur exacte ou approchée à 0,2 % près) */
  | { kind: 'number'; value: string }
  /** plusieurs nombres, un champ chacun ; `unordered` : l'ordre de saisie est libre */
  | { kind: 'numbers'; labels: string[]; values: string[]; unordered?: boolean }
  /** une expression d'une variable, comparée en plusieurs points de `domain` (à une constante près pour une primitive) */
  | { kind: 'expr'; variable: string; value: string; domain: [number, number]; label?: string; upToConstant?: boolean }
  /** un complexe a + ib */
  | { kind: 'complex'; re: string; im: string }
  /** un choix parmi des propositions (LaTeX autorisé) */
  | { kind: 'choice'; options: string[]; correct: number }
  /** démonstration : l'élève rédige sur sa feuille puis compare */
  | { kind: 'reveal' }

export interface Step {
  /** consigne de l'étape */
  prompt: string
  answer: Answer
  /** ligne affichée une fois l'étape réussie (le calcul rédigé) */
  explain: string
  /** aide proposée à la demande ou après deux erreurs (premier palier) */
  hint?: string
  /** paliers suivants, de plus en plus précis : chacun n'est proposé qu'après un nouvel essai */
  moreHints?: string[]
  /** valeur exacte exigée pour cette étape (sinon : réglage de l'exercice, puis du chapitre) */
  exact?: boolean
}

export interface Problem {
  /** ex1, ex2, ex3, bronze, argent, or : identifiant repris dans le lien de la leçon (?ex=…) */
  id: string
  label: string
  statement: string
  steps: Step[]
  /** copie d'un élève à corriger (« trouve l'erreur ») : lignes numérotées, affichées sous l'énoncé */
  work?: string
  /** phrase finale (la réponse à l'exercice) */
  conclusion: string
  /** valeur exacte exigée à toutes les étapes de l'exercice (sauf réglage contraire d'une étape) */
  exact?: boolean
}

export interface Generator {
  label: string
  make: () => Problem
}

/**
 * Contenu d'un chapitre : les exercices du cours, servis par l'API (GET /api/tutorials/guided/<chemin>)
 * à partir de backend/app/data/guided_exercises.json, lui-même produit depuis content/*.ts.
 * L'intitulé et le cours du chapitre sont dans catalog.ts (lus aussi par la page de leçon).
 */
export interface GuideContent {
  path: string
  /** rappel de méthode affiché au-dessus de l'énoncé */
  method?: string
  problems: Problem[]
  /** valeur exacte exigée dans tout le chapitre (sauf réglage contraire d'un exercice ou d'une étape) */
  exact?: boolean
}

/** Réglage « valeur exacte » qui s'applique à une étape : le plus précis l'emporte. */
export const requiresExact = (step: Step, problem?: Pick<Problem, 'exact'>, guide?: Pick<GuideContent, 'exact'>): boolean =>
  step.exact ?? problem?.exact ?? guide?.exact ?? false

/* ---------- Constructeurs (rendent les données lisibles) ---------- */

type Opt = { hint?: string; exact?: boolean }

export const num = (prompt: string, value: string | number, explain: string, opt: Opt = {}): Step => ({
  prompt,
  answer: { kind: 'number', value: String(value) },
  explain,
  ...opt,
})

export const nums = (
  prompt: string,
  labels: string[],
  values: (string | number)[],
  explain: string,
  opt: Opt & { unordered?: boolean } = {},
): Step => ({
  prompt,
  answer: { kind: 'numbers', labels, values: values.map(String), unordered: opt.unordered },
  explain,
  hint: opt.hint,
  exact: opt.exact,
})

export const fx = (
  prompt: string,
  value: string,
  explain: string,
  opt: Opt & { variable?: string; domain?: [number, number]; label?: string; upToConstant?: boolean } = {},
): Step => ({
  prompt,
  answer: { kind: 'expr', variable: opt.variable ?? 'x', value, domain: opt.domain ?? [-3, 3], label: opt.label, upToConstant: opt.upToConstant },
  explain,
  hint: opt.hint,
  exact: opt.exact,
})

export const cplx = (prompt: string, re: string | number, im: string | number, explain: string, opt: Opt = {}): Step => ({
  prompt,
  answer: { kind: 'complex', re: String(re), im: String(im) },
  explain,
  ...opt,
})

export const qcm = (prompt: string, options: string[], correct: number, explain: string, opt: Opt = {}): Step => ({
  prompt,
  answer: { kind: 'choice', options, correct },
  explain,
  ...opt,
})

export const proof = (prompt: string, explain: string, opt: Opt = {}): Step => ({
  prompt,
  answer: { kind: 'reveal' },
  explain,
  ...opt,
})

/* ---------- Vérification ---------- */

/**
 * Réponse acceptée : exactement l'entier attendu (un reste, un nombre de diviseurs, une écriture en base b),
 * sinon à 0,2 % près (0,0005 près au voisinage de 0) pour qu'une valeur approchée de √2 ou ln 5 passe.
 */
export const close = (a: number, b: number) =>
  Number.isInteger(b) ? Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)) : Math.abs(a - b) <= Math.max(5e-4, 2e-3 * Math.abs(b))

/** Égalité « exacte » : seule l'erreur d'arrondi du calcul est tolérée (une valeur approchée à 10 chiffres échoue). */
export const closeExact = (a: number, b: number) => Math.abs(a - b) <= 1e-12 * Math.max(1, Math.abs(b))

/** Valeur numérique d'une réponse attendue (erreur si elle est mal écrite : bug de données). */
export function expected(value: string): number {
  const v = evalNumber(value)
  if (v === null) throw new Error(`réponse attendue illisible : ${value}`)
  return v
}

/** Points de comparaison : répartis dans le domaine, en évitant les valeurs « rondes ». */
export function samples([lo, hi]: [number, number]): number[] {
  return [0.1234, 0.2718, 0.3846, 0.5101, 0.6457, 0.7389, 0.8862].map((t) => lo + t * (hi - lo))
}

export type Verdict = { ok: true } | { ok: false; message: string }

/** Compare une expression saisie à l'expression attendue. */
export function checkExpr(input: string, answer: Extract<Answer, { kind: 'expr' }>): Verdict {
  const f = compile(input, answer.variable)
  if (typeof f === 'string') return { ok: false, message: `Je ne lis pas cette expression : ${f}.` }
  const g = compile(answer.value, answer.variable)
  if (typeof g === 'string') throw new Error(`expression attendue illisible : ${answer.value}`)
  let compared = 0
  let shift: number | null = answer.upToConstant ? null : 0 // primitive : écart constant autorisé
  for (const x of samples(answer.domain)) {
    const want = g(x)
    if (!Number.isFinite(want)) continue
    const got = f(x)
    compared++
    if (shift === null && Number.isFinite(got)) shift = got - want
    if (!Number.isFinite(got) || Math.abs(got - want - (shift ?? 0)) > 1e-6 * Math.max(1, Math.abs(want))) {
      return { ok: false, message: `Ce n'est pas la bonne expression (essaie ${answer.variable} = ${round(x)} pour vérifier).` }
    }
  }
  if (compared < 3) throw new Error(`domaine inadapté pour ${answer.value}`)
  return { ok: true }
}

const round = (x: number) => String(Math.round(x * 100) / 100).replace('.', ',')

/** Compare des nombres saisis aux nombres attendus (dans l'ordre ou non) ; `exact` : valeurs approchées refusées. */
/** À 1 % près : assez proche pour signaler un arrondi trop grossier, pas pour accepter la réponse. */
function near(a: number, b: number): boolean {
  return Math.abs(a - b) <= Math.max(1e-2 * Math.abs(b), 5e-3)
}

export function checkNumbers(inputs: string[], values: string[], unordered = false, exact = false): Verdict {
  const got = inputs.map((s) => evalNumber(s))
  if (got.some((v) => v === null)) return { ok: false, message: 'Écris des nombres : 3, −1/2, √2, ln 5, 0,75…' }
  const want = values.map(expected)
  const verdict = (same: (a: number, b: number) => boolean): Verdict => {
    if (!unordered) {
      const wrong = want.findIndex((w, i) => !same(got[i]!, w))
      return wrong === -1 ? { ok: true } : { ok: false, message: values.length > 1 ? `La valeur n° ${wrong + 1} ne convient pas.` : "Ce n'est pas ça." }
    }
    const left = [...want]
    for (const g of got) {
      const i = left.findIndex((w) => same(g!, w))
      if (i === -1) return { ok: false, message: 'Au moins une des valeurs ne convient pas.' }
      left.splice(i, 1)
    }
    return { ok: true }
  }
  if (!exact) {
    const plain = verdict(close)
    // Trop arrondi (0,67 pour 2/3, 1,41 pour √2) : on le dit, plutôt que « ce n'est pas ça »
    if (!plain.ok && verdict(near).ok) {
      return {
        ok: false,
        message: 'Presque : ta valeur est trop arrondie. Garde au moins 3 chiffres après la virgule, ou écris la valeur exacte (2/3, √2, ln 5…).',
      }
    }
    return plain
  }
  const strict = verdict(closeExact)
  // Juste à peu près, mais pas sous forme exacte : on le dit, plutôt que « ce n'est pas ça »
  if (!strict.ok && verdict(close).ok) {
    return { ok: false, message: 'Bonne valeur approchée, mais la valeur exacte est demandée (ex. ln 5, √2, 2/3).' }
  }
  if (strict.ok) {
    // Valeur exacte et juste : encore faut-il que ses fractions soient simplifiées (2/3 et non 4/6)
    for (const input of inputs) {
      const issue = simplificationIssue(input)
      if (issue) return { ok: false, message: `C'est la bonne valeur, mais elle n'est pas simplifiée : ${issue}.` }
    }
  }
  return strict
}

/**
 * Transformations du plan complexe, avec l'écriture du cours (leçon 2.1 de Géométrie Terminale C).
 * Données et calculs purs (testés dans __tests__/complex.test.ts).
 */
import { add, c, classify, conj, describe, expi, formatAngle, formatC, formatReal, mul, parC, scale, sub, type C } from './complex'

export type TransformId =
  | 'translation'
  | 'homothetie'
  | 'rotation'
  | 'similitude'
  | 'symCentrale'
  | 'conjugaison'
  | 'symAxiale'
  | 'ecriture'

export interface Params {
  /** vecteur (translation) ou b de z′ = az + b */
  b: C
  /** centre Ω, ou point de l'axe pour la symétrie axiale */
  omega: C
  /** rapport (homothétie, similitude) */
  k: number
  /** angle (rotation, similitude) ou angle de l'axe avec l'axe des réels (symétrie axiale) */
  theta: number
  /** a de z′ = az + b */
  a: C
}

export const DEFAULT_PARAMS: Params = { b: c(2, 1), omega: c(1, 1), k: 2, theta: Math.PI / 2, a: c(1, 1) }

export interface TransformInfo {
  id: TransformId
  label: string
  /** paramètres à afficher dans le formulaire */
  uses: ('b' | 'omega' | 'k' | 'theta' | 'a')[]
  /** écriture du cours, avec les valeurs */
  formula: (p: Params) => string
  apply: (z: C, p: Params) => C
  /** écriture z′ = az + b (ou z′ = a·z̄ + b), avec la nature */
  normalForm: (p: Params) => string
  note: string
}

/** Image de z par z′ = a·z + b. */
const affine = (a: C, b: C) => (z: C) => add(mul(a, z), b)

/** a et b de l'écriture z′ = az + b de la transformation (sauf réflexions). */
export function coefficients(id: TransformId, p: Params): { a: C; b: C } | null {
  const centered = (a: C) => ({ a, b: sub(p.omega, mul(a, p.omega)) }) // z′ − ω = a(z − ω)
  switch (id) {
    case 'translation':
      return { a: c(1), b: p.b }
    case 'homothetie':
      return centered(c(p.k))
    case 'rotation':
      return centered(expi(p.theta))
    case 'similitude':
      return centered(scale(expi(p.theta), p.k))
    case 'symCentrale':
      return centered(c(-1))
    case 'ecriture':
      return { a: p.a, b: p.b }
    default:
      return null
  }
}

/** Écrit z′ = az + b proprement : « z′ = 2z − 1 − 2i », « z′ = iz + 1 + i », « z′ = −z̄ ». */
export const writeAffine = (a: C, b: C, bar = false) => {
  const z = bar ? 'z̄' : 'z'
  const as = formatC(a)
  const az = as === '1' ? z : as === '−1' ? `−${z}` : `${parC(a)}${z}`
  const bs = formatC(b)
  if (bs === '0') return `z′ = ${az}`
  return bs.startsWith('−') ? `z′ = ${az} − ${bs.slice(1)}` : `z′ = ${az} + ${bs}`
}

const normal = (id: TransformId) => (p: Params) => {
  const co = coefficients(id, p)!
  return `${writeAffine(co.a, co.b)} : ${describe(classify(co.a, co.b))}.`
}

export const TRANSFORMS: TransformInfo[] = [
  {
    id: 'translation',
    label: 'Translation',
    uses: ['b'],
    formula: (p) => `z′ = z + ${parC(p.b)}`,
    apply: (z, p) => add(z, p.b),
    normalForm: normal('translation'),
    note: 'Tous les points sont déplacés du même vecteur, d’affixe b.',
  },
  {
    id: 'homothetie',
    label: 'Homothétie',
    uses: ['omega', 'k'],
    formula: (p) => `z′ − ${parC(p.omega)} = ${formatReal(p.k)}(z − ${parC(p.omega)})`,
    apply: (z, p) => add(p.omega, scale(sub(z, p.omega), p.k)),
    normalForm: normal('homothetie'),
    note: 'Ω, M et M′ sont alignés et ΩM′ = |k|·ΩM. Si k < 0, M′ est de l’autre côté de Ω.',
  },
  {
    id: 'rotation',
    label: 'Rotation',
    uses: ['omega', 'theta'],
    formula: (p) => `z′ − ${parC(p.omega)} = e^(i${formatAngle(p.theta)})(z − ${parC(p.omega)})`,
    apply: (z, p) => add(p.omega, mul(expi(p.theta), sub(z, p.omega))),
    normalForm: normal('rotation'),
    note: 'ΩM′ = ΩM et l’angle (ΩM, ΩM′) vaut θ : les distances sont conservées.',
  },
  {
    id: 'similitude',
    label: 'Similitude directe',
    uses: ['omega', 'k', 'theta'],
    formula: (p) => `z′ − ${parC(p.omega)} = ${formatReal(p.k)}e^(i${formatAngle(p.theta)})(z − ${parC(p.omega)})`,
    apply: (z, p) => add(p.omega, mul(scale(expi(p.theta), p.k), sub(z, p.omega))),
    normalForm: normal('similitude'),
    note: 'Composée d’une rotation et d’une homothétie de même centre : ΩM′ = k·ΩM et l’angle (ΩM, ΩM′) vaut θ. Avec k = 1, c’est une rotation.',
  },
  {
    id: 'symCentrale',
    label: 'Symétrie centrale',
    uses: ['omega'],
    formula: (p) => `z′ = 2${parC(p.omega)} − z`,
    apply: (z, p) => sub(scale(p.omega, 2), z),
    normalForm: normal('symCentrale'),
    note: 'Ω est le milieu de [MM′] : c’est l’homothétie de rapport −1, et aussi la rotation d’angle π.',
  },
  {
    id: 'conjugaison',
    label: 'Symétrie d’axe (Ox) : conjugué',
    uses: [],
    formula: () => 'z′ = z̄',
    apply: (z) => conj(z),
    normalForm: () => 'z′ = z̄ : la réflexion d’axe l’axe des réels (similitude indirecte).',
    note: 'M′ est le symétrique de M par rapport à l’axe des réels : même partie réelle, partie imaginaire opposée.',
  },
  {
    id: 'symAxiale',
    label: 'Symétrie axiale',
    uses: ['omega', 'theta'],
    formula: (p) => `z′ − ${parC(p.omega)} = e^(i${formatAngle(2 * p.theta)}) · conj(z − ${parC(p.omega)})`,
    apply: (z, p) => add(p.omega, mul(expi(2 * p.theta), conj(sub(z, p.omega)))),
    normalForm: (p) => {
      const a = expi(2 * p.theta)
      const b = sub(p.omega, mul(a, conj(p.omega)))
      return `${writeAffine(a, b, true)} : réflexion d’axe la droite passant par Ω(${formatC(p.omega)}) et faisant l’angle ${formatAngle(p.theta)} avec l’axe des réels.`
    },
    note: 'L’axe est la médiatrice de [MM′]. C’est une similitude indirecte (écriture en z̄), comme le conjugué.',
  },
  {
    id: 'ecriture',
    label: 'Écriture z′ = az + b',
    uses: ['a', 'b'],
    formula: (p) => writeAffine(p.a, p.b),
    apply: (z, p) => affine(p.a, p.b)(z),
    normalForm: (p) =>
      formatC(p.a) === '0' ? 'a = 0 : tous les points ont la même image, ce n’est pas une transformation.' : `${describe(classify(p.a, p.b))[0].toUpperCase()}${describe(classify(p.a, p.b)).slice(1)}.`,
    note: 'a = 1 : translation. Sinon, le point fixe ω = b / (1 − a) est le centre ; a réel : homothétie ; |a| = 1 : rotation ; sinon similitude de rapport |a| et d’angle arg a.',
  },
]

export const transformById = (id: TransformId) => TRANSFORMS.find((t) => t.id === id)!

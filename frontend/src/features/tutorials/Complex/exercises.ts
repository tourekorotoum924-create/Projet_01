/**
 * Énoncés des steppers « image d'un point » et « nature de z′ = az + b » :
 * exemples et exercices du cours (Géométrie Terminale C, chapitre 2) puis tirages au hasard.
 */
import { add, c, expi, mul, scale, sub, type C } from './complex'

// ------------------------------------------------------------------ image d'un point

export type ImageExercise =
  | { kind: 'translation'; b: C; z: C; source?: string }
  | { kind: 'rotation'; omega: C; theta: number; z: C; source?: string }
  | { kind: 'homothetie'; omega: C; k: number; z: C; source?: string }

export const IMAGE_PRESETS: ImageExercise[] = [
  { kind: 'rotation', omega: c(0), theta: (2 * Math.PI) / 3, z: c(1), source: 'Exercice 1 (leçon 2.3)' },
  { kind: 'rotation', omega: c(1), theta: Math.PI / 2, z: c(3), source: 'Exercice 2 (leçon 2.3)' },
  { kind: 'homothetie', omega: c(1, 1), k: -2, z: c(2, 2), source: 'Exercice 3 (leçon 2.3)' },
  { kind: 'homothetie', omega: c(0), k: 3, z: c(1, 2), source: 'Exemple 1 (leçon 2.2)' },
  { kind: 'rotation', omega: c(0), theta: Math.PI / 2, z: c(2, 1), source: 'Exemple 2 (leçon 2.2)' },
]

/** Facteur f de z′ − ω = f(z − ω). */
export const imageFactor = (ex: ImageExercise): C =>
  ex.kind === 'rotation' ? expi(ex.theta) : ex.kind === 'homothetie' ? c(ex.k) : c(1)

export const imageOf = (ex: ImageExercise): C =>
  ex.kind === 'translation' ? add(ex.z, ex.b) : add(ex.omega, mul(imageFactor(ex), sub(ex.z, ex.omega)))

type Rand = (min: number, max: number) => number
const defaultRand: Rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1))
const gauss = (rand: Rand, r = 3): C => c(rand(-r, r), rand(-r, r))
const pick = <T>(rand: Rand, list: T[]): T => list[rand(0, list.length - 1)]

const THETAS = [Math.PI / 2, -Math.PI / 2, Math.PI, Math.PI / 3, (2 * Math.PI) / 3, -Math.PI / 3, Math.PI / 6]

export function randomImageExercise(rand: Rand = defaultRand): ImageExercise {
  const kind = pick(rand, ['rotation', 'rotation', 'homothetie', 'homothetie', 'translation'] as const)
  let z = gauss(rand)
  const omega = rand(0, 2) === 0 ? c(0) : gauss(rand, 2)
  while (z.re === omega.re && z.im === omega.im) z = gauss(rand)
  if (kind === 'translation') return { kind, b: gauss(rand), z }
  if (kind === 'homothetie') return { kind, omega, k: pick(rand, [-3, -2, -1, 2, 3, 1 / 2, -1 / 2]), z }
  return { kind, omega, theta: pick(rand, THETAS), z }
}

// ------------------------------------------------------------------ nature de z′ = az + b

export interface NatureExercise {
  a: C
  b: C
  source?: string
}

export const NATURE_PRESETS: NatureExercise[] = [
  { a: c(2), b: c(0), source: 'Défi Bronze (leçon 2.3)' },
  { a: c(0, 1), b: c(1, 1), source: 'Défi Argent (leçon 2.3)' },
  { a: c(1, 1), b: c(2), source: 'Exemple 3 (leçon 2.2)' },
  { a: c(1), b: c(2, -1) },
  { a: c(-1), b: c(4, 2) },
]

/** a dont l'argument est un multiple de π/4 et le module simple : les calculs restent exacts. */
const A_VALUES: C[] = [c(2), c(3), c(-2), c(-1), c(1 / 2), c(0, 1), c(0, -1), c(-1, 0), c(1, 1), c(1, -1), c(-1, 1), c(0, 2), c(-2, -2), c(2, 2)]

export function randomNatureExercise(rand: Rand = defaultRand): NatureExercise {
  if (rand(0, 5) === 0) return { a: c(1), b: gauss(rand) } // translation
  const a = pick(rand, A_VALUES)
  const omega = gauss(rand, 3)
  // b choisi pour que le centre ω soit à coordonnées entières : b = ω(1 − a)
  return { a, b: mul(omega, sub(c(1), a)) }
}

/** Point exemple pour la figure : M = ω + 2 (ou 1 + i pour une translation). */
export const samplePoint = (omega: C | undefined): C => (omega ? add(omega, scale(c(1), 2)) : c(1, 1))

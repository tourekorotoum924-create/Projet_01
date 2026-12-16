// Fonctions pures de l'exercice « classe modulo n » (testées dans __tests__/classModulo.test.ts)
import { mod } from '../math/arith'
import type { ClassMethod, ClassModuloItem, ClassModuloResult } from './types'

/** Reste mathématique (implémentation commune dans math/arith). */
export { mod }

export const MIN_MODULO = 2
export const MAX_MODULO = 20


/** n est-il un modulo utilisable dans l'exercice ? */
export function isValidModulo(n: number): boolean {
  return Number.isInteger(n) && n >= MIN_MODULO && n <= MAX_MODULO
}

/** Tire `count` entiers dans [min, max], sans réponse. */
export function generateRandomValues(count = 5, min = -50, max = 50): ClassModuloItem[] {
  return Array.from({ length: count }, () => ({
    value: Math.floor(Math.random() * (max - min + 1)) + min,
    answer: '',
  }))
}

/** Compare les réponses de l'élève aux classes attendues. */
export function checkAnswers(items: ClassModuloItem[], n: number): ClassModuloResult[] {
  return items.map(({ value, answer }) => {
    const expected = mod(value, n)
    const given = Number(answer)
    return { value, answer: given, expected, ok: answer !== '' && given === expected }
  })
}

/** Écrit un entier négatif entre parenthèses : -5 -> "(-5)". */
const p = (x: number) => (x < 0 ? `(${x})` : `${x}`)

/**
 * Étapes du calcul de la classe de a modulo n selon la méthode choisie.
 * Chaque chaîne est une ligne à afficher à l'élève.
 */
export function explain(a: number, n: number, method: ClassMethod): string[] {
  const r = mod(a, n)
  const q = (a - r) / n // quotient euclidien : a = n·q + r avec 0 ≤ r < n

  switch (method) {
    case 'division':
      return [
        `On cherche q et r entiers tels que ${a} = ${n} × q + r avec 0 ≤ r < ${n}.`,
        `q = ⌊${a} / ${n}⌋ = ${q}`,
        `r = ${a} − ${n} × ${p(q)} = ${r}`,
        `${a} = ${n} × ${p(q)} + ${r}, et 0 ≤ ${r} < ${n}, donc ${a} ≡ ${r} [${n}].`,
      ]

    case 'formule': {
      const t = a % n // reste « tronqué » de JS, du signe de a
      return [
        `Reste tronqué : ${a} % ${n} = ${t}${t < 0 ? ' (négatif car a < 0)' : ''}`,
        `On ajoute ${n} : ${t} + ${n} = ${t + n}`,
        `On reprend le reste : ${t + n} % ${n} = ${r}`,
        `Donc ${a} ≡ ${r} [${n}].`,
      ]
    }

    case 'equivalence': {
      // On ajoute (a < 0) ou retranche (a ≥ n) n jusqu'à tomber dans [0, n − 1].
      const k = Math.abs(q)
      if (k === 0) {
        return [`0 ≤ ${a} < ${n} : ${a} est déjà dans [0, ${n - 1}].`, `Donc ${a} ≡ ${a} [${n}].`]
      }
      const step = a < 0 ? n : -n
      const chain = Array.from({ length: k + 1 }, (_, i) => a + i * step)
      const shown =
        chain.length <= 7 ? chain.join(' → ') : `${chain.slice(0, 3).join(' → ')} → … → ${chain.slice(-2).join(' → ')}`
      return [
        `${a < 0 ? 'On ajoute' : 'On retranche'} ${n} jusqu'à obtenir un nombre de [0, ${n - 1}] :`,
        shown,
        `${k} fois : ${a} ${a < 0 ? '+' : '−'} ${k} × ${n} = ${r}`,
        `Ajouter un multiple de ${n} ne change pas la classe, donc ${a} ≡ ${r} [${n}].`,
      ]
    }
  }
}

/** Couleur de la classe r (une teinte par classe) et couleur de texte lisible dessus. */
export function classColors(r: number, n: number): { bg: string; fg: string } {
  const hue = Math.round((r * 360) / n)
  // Teintes claires (jaune → cyan) : texte foncé ; sinon texte blanc.
  const light = hue >= 40 && hue <= 200
  return { bg: `hsl(${hue}, 70%, 50%)`, fg: light ? '#1a202c' : '#ffffff' }
}

/** Petits outils pour écrire les énoncés tirés au hasard (LaTeX) et leurs réponses. */

export const randInt = (lo: number, hi: number) => lo + Math.floor(Math.random() * (hi - lo + 1))

export const pick = <T,>(xs: readonly T[]): T => xs[Math.floor(Math.random() * xs.length)]

/** Entier non nul dans [lo, hi]. */
export const randNonZero = (lo: number, hi: number) => {
  for (;;) {
    const v = randInt(lo, hi)
    if (v !== 0) return v
  }
}

export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b))

/** Nombre en LaTeX, virgule décimale (2{,}5). */
export const n = (x: number): string => {
  const s = Number.isInteger(x) ? String(x) : String(Math.round(x * 1e6) / 1e6)
  return s.replace('.', '{,}')
}

/** Fraction p/q réduite en LaTeX (entier si possible). */
export const frac = (p: number, q: number): string => {
  const g = gcd(p, q) || 1
  let a = p / g
  let b = q / g
  if (b < 0) {
    a = -a
    b = -b
  }
  if (b === 1) return String(a)
  return `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{${b}}`
}

/** Fraction p/q réduite, écrite comme un élève la tape (« 2/3 », « -1/2 », « 4 ») : valeur attendue. */
export const fracAnswer = (p: number, q: number): string => {
  const g = gcd(p, q) || 1
  let a = p / g
  let b = q / g
  if (b < 0) {
    a = -a
    b = -b
  }
  return b === 1 ? String(a) : `${a}/${b}`
}

/** Monôme c·v^d pour un polynôme (sans le signe du premier terme géré à part). */
function mono(c: number, v: string, d: number): string {
  const a = Math.abs(c)
  const coef = d > 0 && a === 1 ? '' : n(a)
  if (d === 0) return n(a)
  return `${coef}${v}${d > 1 ? `^${d}` : ''}`
}

/** Polynôme en LaTeX, coefficients du plus haut degré au terme constant : [1, -7, 12] -> x^2-7x+12. */
export const poly = (coefs: number[], v = 'x'): string => {
  const deg = coefs.length - 1
  let out = ''
  coefs.forEach((c, i) => {
    if (c === 0) return
    const d = deg - i
    const sign = c < 0 ? '-' : out ? '+' : ''
    out += sign + mono(c, v, d)
  })
  return out || '0'
}

/** Terme précédé de son signe : + 3, - 3 (pour écrire « ax + by »). */
export const signed = (x: number, body = n(Math.abs(x))): string => `${x < 0 ? '-' : '+'}${body}`

/** a·v avec coefficient 1/−1 simplifié (premier terme). */
export const coefVar = (a: number, v: string): string => (a === 1 ? v : a === -1 ? `-${v}` : `${n(a)}${v}`)

/** ± a·v en terme suivant. */
export const termVar = (a: number, v: string): string => (a < 0 ? '-' : '+') + (Math.abs(a) === 1 ? v : `${n(Math.abs(a))}${v}`)

/** Complexe a + ib (entiers) en LaTeX. */
export const cx = (a: number, b: number): string => {
  if (b === 0) return n(a)
  const im = Math.abs(b) === 1 ? 'i' : `${n(Math.abs(b))}i`
  if (a === 0) return `${b < 0 ? '-' : ''}${im}`
  return `${n(a)}${b < 0 ? '-' : '+'}${im}`
}

/** Nombre entre parenthèses s'il est négatif (pour l'écrire dans un produit ou une puissance). */
export const p = (x: number): string => (x < 0 ? `(${n(x)})` : n(x))

/** Terme constant ajouté : « +3 », « -3 », rien pour 0. */
export const plus = (x: number): string => (x === 0 ? '' : x > 0 ? `+${n(x)}` : `-${n(-x)}`)

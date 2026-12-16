/**
 * Nombres complexes pour les tutoriels de transformations du plan.
 * Fonctions pures, testées dans __tests__/complex.test.ts.
 */

export interface C {
  re: number
  im: number
}

export const c = (re: number, im = 0): C => ({ re, im })
export const add = (a: C, b: C): C => c(a.re + b.re, a.im + b.im)
export const sub = (a: C, b: C): C => c(a.re - b.re, a.im - b.im)
export const mul = (a: C, b: C): C => c(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re)
export const scale = (a: C, k: number): C => c(a.re * k, a.im * k)
export const conj = (a: C): C => c(a.re, -a.im)
export const abs = (a: C): number => Math.hypot(a.re, a.im)
export const arg = (a: C): number => Math.atan2(a.im, a.re)
export const expi = (theta: number): C => c(Math.cos(theta), Math.sin(theta))
export const div = (a: C, b: C): C => {
  const d = b.re * b.re + b.im * b.im
  return c((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d)
}

const EPS = 1e-9
export const near = (x: number, y: number, eps = EPS) => Math.abs(x - y) < eps
export const nearC = (a: C, b: C, eps = EPS) => near(a.re, b.re, eps) && near(a.im, b.im, eps)

// ------------------------------------------------------------------ écriture exacte

const ROOTS = [2, 3, 5, 6, 7]

/**
 * Écrit un réel sous forme exacte quand c'est possible : entier, p/q (q ≤ 12), p√s/q (s ∈ {2, 3, 5, 6, 7}),
 * sinon en décimal arrondi à 3 chiffres. Jamais de « −0 » ni de 0,9999999.
 */
export function formatReal(x: number): string {
  if (near(x, Math.round(x), 1e-9)) return String(Math.round(x) + 0).replace('-', '−')
  const sign = x < 0 ? '−' : ''
  const ax = Math.abs(x)
  for (let q = 2; q <= 12; q++) {
    const p = ax * q
    if (near(p, Math.round(p), 1e-9)) return `${sign}${Math.round(p)}/${q}`
  }
  for (const s of ROOTS) {
    for (let q = 1; q <= 12; q++) {
      const p = (ax * q) / Math.sqrt(s)
      if (near(p, Math.round(p), 1e-9) && Math.round(p) > 0) {
        const coef = Math.round(p) === 1 ? '' : String(Math.round(p))
        return `${sign}${coef}√${s}${q === 1 ? '' : `/${q}`}`
      }
    }
  }
  // somme d'un rationnel et d'une racine : p/d + q√s/d (ex. −2 − √3, 1/2 + √3/2)
  for (const s of [3, 2]) {
    for (let d = 1; d <= 4; d++) {
      for (let q = 1; q <= 12; q++) {
        for (const sq of [q, -q]) {
          const p = x * d - sq * Math.sqrt(s)
          if (near(p, Math.round(p), 1e-9) && Math.round(p) !== 0 && Math.abs(p) <= 200) {
            const first = formatReal(Math.round(p) / d)
            const second = formatReal((Math.abs(sq) * Math.sqrt(s)) / d)
            return `${first} ${sq < 0 ? '−' : '+'} ${second}`
          }
        }
      }
    }
  }
  return `${sign}${ax.toFixed(3).replace(/\.?0+$/, '').replace('.', ',')}`
}

/** Écrit a + bi : « 3 − 2i », « i », « −1/2 + (√3/2)i », « 0 ». */
export function formatC(z: C): string {
  const re = near(z.re, 0) ? 0 : z.re
  const im = near(z.im, 0) ? 0 : z.im
  if (im === 0) return formatReal(re)
  const mag = formatReal(Math.abs(im))
  const imPart = mag === '1' ? 'i' : /^\d+$/.test(mag) ? `${mag}i` : `(${mag})i`
  if (re === 0) return im < 0 ? `−${imPart}` : imPart
  return `${formatReal(re)} ${im < 0 ? '−' : '+'} ${imPart}`
}

/** Écrit un complexe entre parenthèses s'il a deux termes ou un signe : (1 + i), (−2). */
export const parC = (z: C): string => {
  const s = formatC(z)
  return /[ −]/.test(s) ? `(${s})` : s
}

/** Angle en fraction de π : « π/2 », « −2π/3 », « π », « 0 » (sinon en radians décimaux). */
export function formatAngle(theta: number): string {
  let t = theta
  while (t > Math.PI + EPS) t -= 2 * Math.PI
  while (t <= -Math.PI + EPS) t += 2 * Math.PI
  if (near(t, 0, 1e-9)) return '0'
  const r = t / Math.PI
  for (let q = 1; q <= 12; q++) {
    const p = r * q
    if (near(p, Math.round(p), 1e-9)) {
      const n = Math.round(p)
      const sign = n < 0 ? '−' : ''
      const num = Math.abs(n) === 1 ? 'π' : `${Math.abs(n)}π`
      return `${sign}${num}${q === 1 ? '' : `/${q}`}`
    }
  }
  return `${formatReal(t)} rad`
}

/** Angles proposés dans les listes (en multiples de π/12), de −π (exclu) à π. */
export const ANGLES: { label: string; value: number }[] = [
  0, 1 / 6, 1 / 4, 1 / 3, 1 / 2, 2 / 3, 3 / 4, 5 / 6, 1, -1 / 6, -1 / 4, -1 / 3, -1 / 2, -2 / 3, -3 / 4, -5 / 6,
].map((f) => ({ label: formatAngle(f * Math.PI), value: f * Math.PI }))

// ------------------------------------------------------------------ saisie

/**
 * Lit un réel saisi par l'élève : « 3 », « −2,5 », « 1/2 », « √3 », « 2√3 », « −√3/2 », « 0.866 ».
 * Renvoie null si la saisie n'est pas lisible (ou vide).
 */
export function parseReal(input: string): number | null {
  const s = input.trim().replace(/−/g, '-').replace(/,/g, '.').replace(/\s+/g, '').replace(/sqrt/gi, '√')
  // somme de termes : « −2 − √3 », « 1/2 + √3/2 »
  const terms = s.match(/[+-]?[^+-]+/g)
  if (terms && terms.length > 1 && terms.join('') === s) {
    let total = 0
    for (const t of terms) {
      const v = parseTerm(t)
      if (v === null) return null
      total += v
    }
    return total
  }
  return parseTerm(s)
}

function parseTerm(s: string): number | null {
  const m = /^([+-])?(\d+(?:\.\d+)?)?(?:√(\d+(?:\.\d+)?))?(?:\/(\d+(?:\.\d+)?))?$/.exec(s)
  if (!m || (m[2] === undefined && m[3] === undefined)) return null
  const sign = m[1] === '-' ? -1 : 1
  const coef = m[2] !== undefined ? Number(m[2]) : 1
  const root = m[3] !== undefined ? Math.sqrt(Number(m[3])) : 1
  const den = m[4] !== undefined ? Number(m[4]) : 1
  if (den === 0) return null
  return (sign * coef * root) / den
}

/** Une réponse est juste si elle vaut la valeur exacte, ou si c'est une valeur approchée à 0,005 près. */
export const matches = (answer: number, exact: number) => Math.abs(answer - exact) < 5e-3

// ------------------------------------------------------------------ transformations z' = az + b

export type Nature = 'identité' | 'translation' | 'homothétie' | 'rotation' | 'similitude'

export interface Classification {
  nature: Nature
  /** point fixe (centre), si a ≠ 1 */
  omega?: C
  /** rapport : k réel pour une homothétie, |a| pour une similitude */
  ratio?: number
  /** angle arg a, pour une rotation ou une similitude */
  angle?: number
  /** vecteur, pour une translation */
  vector?: C
}

/** Nature et éléments caractéristiques de z' = az + b (a ≠ 0). */
export function classify(a: C, b: C): Classification {
  if (nearC(a, c(1))) return nearC(b, c(0)) ? { nature: 'identité' } : { nature: 'translation', vector: b }
  const omega = div(b, sub(c(1), a))
  if (near(a.im, 0)) return { nature: 'homothétie', omega, ratio: a.re }
  if (near(abs(a), 1)) return { nature: 'rotation', omega, angle: arg(a) }
  return { nature: 'similitude', omega, ratio: abs(a), angle: arg(a) }
}

/** Phrase de conclusion : « rotation de centre Ω(i) et d'angle π/2 ». */
export function describe(k: Classification): string {
  const center = k.omega ? `de centre Ω(${formatC(k.omega)})` : ''
  switch (k.nature) {
    case 'identité':
      return "l'identité (tout point est fixe)"
    case 'translation':
      return `la translation de vecteur d'affixe ${formatC(k.vector!)}`
    case 'homothétie':
      return `l'homothétie ${center} et de rapport ${formatReal(k.ratio!)}${near(k.ratio!, -1) ? ' (symétrie centrale)' : ''}`
    case 'rotation':
      return `la rotation ${center} et d'angle ${formatAngle(k.angle!)}`
    case 'similitude':
      return `la similitude directe ${center}, de rapport ${formatReal(k.ratio!)} et d'angle ${formatAngle(k.angle!)}`
  }
}

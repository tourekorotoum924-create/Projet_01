/**
 * Coefficients de Bézout par trois méthodes (Euclide étendu, remontée, matricielle).
 * Toutes partent des mêmes divisions euclidiennes. Testé dans __tests__/bezout.test.ts.
 *
 * Notations : r0 = a, r1 = b (a ≥ b ≥ 1), puis r(j+1) = r(j−1) mod r(j).
 * La division j (j = 1 … m) s'écrit r(j−1) = q(j)·r(j) + r(j+1) ; r(m) = pgcd, r(m+1) = 0.
 */

export interface Division {
  /** indice j de la division */
  j: number
  dividend: number
  divisor: number
  q: number
  r: number
}

export interface Euclid {
  a: number
  b: number
  /** restes r0 … r(m) (sans le 0 final) */
  rems: number[]
  /** quotients q1 … q(m), indexés à partir de 1 (qs[0] inutilisé) */
  qs: number[]
  divisions: Division[]
  gcd: number
  /** indice du pgcd dans rems */
  m: number
}

/** Divisions euclidiennes successives de a par b (a ≥ b ≥ 1). */
export function euclid(a: number, b: number): Euclid {
  const rems = [a, b]
  const qs = [0]
  const divisions: Division[] = []
  while (rems[rems.length - 1] !== 0) {
    const j = rems.length - 1
    const dividend = rems[j - 1]
    const divisor = rems[j]
    const q = Math.floor(dividend / divisor)
    const r = dividend - q * divisor
    qs.push(q)
    divisions.push({ j, dividend, divisor, q, r })
    rems.push(r)
  }
  rems.pop() // le 0 final
  return { a, b, rems, qs, divisions, gcd: rems[rems.length - 1], m: rems.length - 1 }
}

// ------------------------------------------------------------------ Euclide étendu (tableau)

export interface ExtendedRow {
  r: number
  /** quotient de la division qui a produit ce reste (absent pour r0 et r1) */
  q?: number
  u: number
  v: number
}

/** Tableau r = a·u + b·v : chaque ligne = avant-dernière − q × précédente. */
export function extendedTable(e: Euclid): ExtendedRow[] {
  const rows: ExtendedRow[] = [
    { r: e.a, u: 1, v: 0 },
    { r: e.b, u: 0, v: 1 },
  ]
  for (let k = 2; k <= e.m; k++) {
    const q = e.qs[k - 1]
    const p2 = rows[k - 2]
    const p1 = rows[k - 1]
    rows.push({ r: e.rems[k], q, u: p2.u - q * p1.u, v: p2.v - q * p1.v })
  }
  return rows
}

// ------------------------------------------------------------------ remontée

export interface BackStep {
  /** indices (i, i+1) des restes sur lesquels porte l'expression : pgcd = x·r(i) + y·r(i+1) */
  on: [number, number]
  coeffs: [number, number]
  /** égalité utilisée à cette étape : r(k) = r(k−2) − q·r(k−1) (absent pour le cas trivial) */
  uses?: { k: number; q: number }
}

/**
 * Remontée : on part de l'avant-dernière division, pgcd = r(m−2) − q(m−1)·r(m−1),
 * puis on remplace le plus petit reste par son expression jusqu'à n'avoir que a et b.
 */
export function backSubstitution(e: Euclid): BackStep[] {
  const { m, qs } = e
  if (m === 1) return [{ on: [0, 1], coeffs: [0, 1] }] // b divise a : pgcd = b = 0·a + 1·b
  const steps: BackStep[] = [{ on: [m - 2, m - 1], coeffs: [1, -qs[m - 1]], uses: { k: m, q: qs[m - 1] } }]
  // expression courante : pgcd = α·r(pos−1) + β·r(pos)
  let pos = m - 1
  let [alpha, beta] = [1, -qs[m - 1]]
  while (pos >= 2) {
    // r(pos) = r(pos−2) − q(pos−1)·r(pos−1)
    const q = qs[pos - 1]
    ;[alpha, beta] = [beta, alpha - beta * q]
    steps.push({ on: [pos - 2, pos - 1], coeffs: [alpha, beta], uses: { k: pos, q } })
    pos--
  }
  return steps
}

// ------------------------------------------------------------------ matricielle

export type Mat = [[number, number], [number, number]]

export const mul = (A: Mat, B: Mat): Mat => [
  [A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]],
  [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]],
]

export const IDENTITY: Mat = [
  [1, 0],
  [0, 1],
]

/**
 * Chaque division (r(j−1), r(j)) ↦ (r(j), r(j+1)) s'écrit M(j)·(r(j−1), r(j)) avec M(j) = [[0, 1], [1, −q(j)]].
 * P(k) = M(k)·…·M(1) ; après la dernière division, P·(a, b) = (pgcd, 0) : la 1re ligne de P donne (u, v).
 */
export function matrixSteps(e: Euclid): { M: Mat; P: Mat }[] {
  let P = IDENTITY
  return e.divisions.map((d) => {
    const M: Mat = [
      [0, 1],
      [1, -d.q],
    ]
    P = mul(M, P)
    return { M, P }
  })
}

/** Écrit un entier négatif entre parenthèses. */
export const par = (x: number) => (x < 0 ? `(${x})` : `${x}`)

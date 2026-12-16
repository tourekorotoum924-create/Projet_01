/**
 * Arithmétique modulaire — module de référence des tutoriels de congruence.
 * Toutes les fonctions acceptent des entiers négatifs et sont testées dans
 * src/features/Arithmetics/__tests__/arith.test.ts.
 */

/** Reste mathématique de a par n, toujours dans [0, |n| − 1] (jamais −0). */
export function mod(a: number, n: number): number {
  const m = Math.abs(n)
  const r = (a % m) + 0
  return r < 0 ? r + m : r
}

/** PGCD positif ; gcd(0, 0) = 0. */
export function gcd(a: number, b: number): number {
  let x = Math.abs(a)
  let y = Math.abs(b)
  while (y !== 0) [x, y] = [y, x % y]
  return x
}

/**
 * Algorithme d'Euclide étendu : renvoie [g, u, v] avec a·u + b·v = g et g = pgcd(a, b) ≥ 0.
 * Le quotient est tronqué (Math.trunc), cohérent avec l'opérateur % de JS :
 * l'identité de Bézout reste vraie pour des entiers négatifs.
 */
export function egcd(a: number, b: number): [number, number, number] {
  let [r0, r1] = [a, b]
  let [u0, u1] = [1, 0]
  let [v0, v1] = [0, 1]
  while (r1 !== 0) {
    const q = Math.trunc(r0 / r1)
    ;[r0, r1] = [r1, r0 - q * r1]
    ;[u0, u1] = [u1, u0 - q * u1]
    ;[v0, v1] = [v1, v0 - q * v1]
  }
  return r0 < 0 ? [-r0, -u0, -v0] : [r0 + 0, u0 + 0, v0 + 0]
}

/** Inverse de a modulo n dans [0, n − 1], ou undefined si pgcd(a, n) ≠ 1. */
export function modInverse(a: number, n: number): number | undefined {
  const m = Math.abs(n)
  if (m === 0) return undefined
  const [g, u] = egcd(mod(a, m), m)
  return g === 1 ? mod(u, m) : undefined
}

/** a·b mod n sans perte de précision (BigInt si le produit dépasse 2^53). */
export function mulMod(a: number, b: number, n: number): number {
  const p = a * b
  if (Number.isSafeInteger(p)) return mod(p, n)
  return Number(((BigInt(a) * BigInt(b)) % BigInt(n) + BigInt(n)) % BigInt(n))
}

/** a^e mod n par exponentiation rapide (e ≥ 0, n ≥ 1). */
export function modPow(a: number, e: number, n: number): number {
  if (n === 1) return 0
  let result = 1
  let base = mod(a, n)
  let k = e
  while (k > 0) {
    if (k % 2 === 1) result = mulMod(result, base, n)
    base = mulMod(base, base, n)
    k = Math.floor(k / 2)
  }
  return result
}

/** Test de primalité par divisions successives (suffisant pour les tailles de l'application). */
export function isPrime(n: number): boolean {
  if (!Number.isInteger(n) || n < 2) return false
  if (n < 4) return true
  if (n % 2 === 0) return false
  for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false
  return true
}

// ------------------------------------------------------------------ exponentiation rapide

/** État de l'algorithme au début d'une étape. */
export interface FastExpRow {
  /** exposant restant */
  e: number
  /** bit de poids faible de e (e mod 2) */
  bit: 0 | 1
  /** résultat partiel r avant l'étape */
  r: number
  /** base b avant l'étape (a^(2^i) mod n) */
  b: number
  /** r après l'étape : r·b mod n si bit = 1, sinon r */
  nextR: number
  /** b après l'étape : b² mod n */
  nextB: number
}

/** Trace complète de l'exponentiation rapide de a^p mod n (une ligne par bit de p). */
export function fastExpTrace(a: number, p: number, n: number): { rows: FastExpRow[]; result: number } {
  const rows: FastExpRow[] = []
  let r = mod(1, n)
  let b = mod(a, n)
  let e = p
  while (e > 0) {
    const bit = (e % 2) as 0 | 1
    const nextR = bit === 1 ? mulMod(r, b, n) : r
    const nextB = mulMod(b, b, n)
    rows.push({ e, bit, r, b, nextR, nextB })
    r = nextR
    b = nextB
    e = Math.floor(e / 2)
  }
  return { rows, result: r }
}

// ------------------------------------------------------------------ équation a·x ≡ b (mod n)

export interface LinearCongruence {
  /** a et b ramenés dans [0, n − 1] */
  A: number
  B: number
  n: number
  /** d = pgcd(A, n) */
  d: number
  /** l'équation a des solutions ssi d | B */
  solvable: boolean
  /** équation réduite a'·x ≡ b' (mod n') (définie si solvable) */
  aR: number
  bR: number
  nR: number
  /** solution de référence x₀ dans [0, n' − 1] */
  x0?: number
  /** toutes les solutions dans [0, n − 1] (d solutions) */
  solutions: number[]
}

/** Résout a·x ≡ b (mod n), n ≥ 1. */
export function solveLinearCongruence(a: number, b: number, n: number): LinearCongruence {
  const A = mod(a, n)
  const B = mod(b, n)
  const d = gcd(A, n) // gcd(0, n) = n
  const solvable = B % d === 0
  const aR = A / d
  const bR = B / d
  const nR = n / d
  if (!solvable) return { A, B, n, d, solvable, aR, bR, nR, solutions: [] }
  const inv = modInverse(aR, nR) ?? 0 // nR = 1 => tout entier convient
  const x0 = mulMod(inv, bR, nR)
  const solutions = Array.from({ length: d }, (_, k) => x0 + k * nR)
  return { A, B, n, d, solvable, aR, bR, nR, x0, solutions }
}

/** Écrit un entier négatif entre parenthèses : −5 -> "(−5)". */
export const par = (x: number): string => (x < 0 ? `(${x})` : `${x}`)

const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' }

/** Puissance écrite en texte avec exposant en chiffres supérieurs : pow(3, 13) -> "3¹³", pow(-2, 5) -> "(-2)⁵". */
export const pow = (a: number | string, e: number | string): string =>
  `${typeof a === 'number' ? par(a) : a}${String(e).replace(/[0-9-]/g, (c) => SUP[c])}`

// ------------------------------------------------------------------ périodicité des puissances

/**
 * Suite r_k = a^k mod n (k = 0, 1, …) jusqu'à la première répétition.
 * values contient r_0 … r_(k0+λ) ; r_(k0+λ) = r_k0 est la première valeur déjà vue.
 * k0 = indice du début du cycle, λ = longueur du cycle.
 */
export function powerCycle(a: number, n: number): { values: number[]; k0: number; lambda: number } {
  const seen = new Map<number, number>()
  const values: number[] = []
  let r = mod(1, n)
  for (let k = 0; ; k++) {
    values.push(r)
    const first = seen.get(r)
    if (first !== undefined) return { values, k0: first, lambda: k - first }
    seen.set(r, k)
    r = mulMod(r, a, n)
  }
}

/** Exposant réduit : p si p < k0, sinon k0 + (p − k0) mod λ. */
export function reduceExponent(p: number, k0: number, lambda: number): number {
  return p < k0 ? p : k0 + ((p - k0) % lambda)
}

const SUB = '₀₁₂₃₄₅₆₇₈₉'
/** Indice en chiffres inférieurs : sub(12) -> "₁₂". */
export const sub = (k: number): string => String(k).replace(/\d/g, (c) => SUB[Number(c)])

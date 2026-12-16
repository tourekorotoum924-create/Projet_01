/**
 * Arithmétique : exercices tirés au hasard, chapitre par chapitre. Ils sont calculés dans le navigateur :
 * ce sont des méthodes, pas le contenu du cours (celui-ci est servi par l'API, voir ../content).
 */
import { fx, num, nums, qcm, type Generator, type Problem } from '../types'
import { gcd, pick, randInt } from '../tex'

const L = String.raw

/** Écriture française des grands nombres : 1 234. */
const fr = (x: number) => (Math.abs(x) >= 10000 ? String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') : String(x))

/* ---------- Chapitre 1 : divisibilité et division euclidienne ---------- */

function randomDivision(): Problem {
  const b = randInt(3, 60)
  const a = randInt(-400, 2000)
  const q = Math.floor(a / b)
  const r = a - b * q
  return {
    id: 'hasard',
    label: 'Division euclidienne',
    statement: L`Quotient et reste de la division euclidienne de $${fr(a)}$ par $${b}$.`,
    steps: [
      nums(L`Encadre $${fr(a)}$ entre deux multiples consécutifs de $${b}$ : $${b}q\le${fr(a)}<${b}(q+1)$. Donne $q$ puis $r=${fr(a)}-${b}q$ ($0\le r<${b}$).`, ['$q=$', '$r=$'], [q, r], L`$${b}\times${q < 0 ? `(${q})` : q}=${b * q}\le${fr(a)}<${b * (q + 1)}$ : $q=${q}$ et $r=${r}$.`, {
        hint: a < 0 ? L`$a$ est négatif : le quotient est négatif et le reste reste positif.` : 'Divise à la calculatrice, puis prends la partie entière.',
      }),
    ],
    conclusion: L`$${fr(a)}=${b}\times${q < 0 ? `(${q})` : q}+${r}$ avec $0\le${r}<${b}$.`,
  }
}

/* ---------- Chapitre 2 : PGCD et PPCM ---------- */

function randomPgcdPpcm(): Problem {
  const d = pick([2, 3, 4, 5, 6, 7, 12, 15])
  let a = randInt(2, 15)
  let b = randInt(2, 15)
  while (gcd(a, b) !== 1 || a === b) b = randInt(2, 15)
  if (a > b) [a, b] = [b, a]
  const [A, B] = [a * d, b * d]
  const steps: string[] = []
  let [x, y] = [B, A]
  while (y) {
    steps.push(`${x}=${y}\\times${Math.floor(x / y)}+${x % y}`)
    ;[x, y] = [y, x % y]
  }
  return {
    id: 'hasard',
    label: 'PGCD et PPCM',
    statement: L`Calculer $\operatorname{PGCD}(${A},${B})$ et $\operatorname{PPCM}(${A},${B})$.`,
    steps: [
      num(L`Algorithme d'Euclide : le PGCD est le dernier reste non nul.`, d, L`$${steps.join('\\ ;\\ ')}$ : PGCD $=${d}$.`),
      num(L`$\operatorname{PPCM}=\dfrac{ab}{\operatorname{PGCD}}$.`, (A * B) / d, L`$\dfrac{${A}\times${B}}{${d}}=${(A * B) / d}$`),
    ],
    conclusion: L`$\operatorname{PGCD}=${d}$ et $\operatorname{PPCM}=${(A * B) / d}$.`,
  }
}

/* ---------- Chapitre 3 : Gauss ---------- */

function randomGauss(): Problem {
  let a = randInt(2, 20)
  let b = randInt(2, 20)
  while (gcd(a, b) !== 1 || a === b) b = randInt(2, 20)
  if (a > b) [a, b] = [b, a]
  return {
    id: 'hasard',
    label: 'Équation ax = by',
    statement: L`Résoudre dans $\mathbb Z^2$ l'équation $${a}x=${b}y$.`,
    steps: [
      num(L`Calcule $\operatorname{PGCD}(${a},${b})$.`, 1, L`$\operatorname{PGCD}(${a},${b})=1$`),
      qcm(L`$${a}$ divise $${b}y$ et est premier avec $${b}$. D'après Gauss…`, [L`$${a}$ divise $y$`, L`$${b}$ divise $y$`, L`$${a}$ divise $x$`], 0, L`$${a}\mid y$ : $y=${a}k$.`),
      fx(L`Avec $y=${a}k$, exprime $x$ en fonction de $k$.`, `${b}k`, L`$${a}x=${b}\times${a}k$ donc $x=${b}k$.`, { variable: 'k', label: '$x=$', domain: [-5, 5] }),
    ],
    conclusion: L`$\mathcal S=\{(${b}k,${a}k),\ k\in\mathbb Z\}$.`,
  }
}

/* ---------- Chapitre 4 : nombres premiers ---------- */

function randomFactorization(): Problem {
  for (;;) {
    const e = [randInt(0, 4), randInt(0, 3), randInt(0, 2), randInt(0, 2)]
    const value = 2 ** e[0] * 3 ** e[1] * 5 ** e[2] * 7 ** e[3]
    if (value < 60 || value > 20000) continue
    const tex = [2, 3, 5, 7]
      .map((p, i) => (e[i] === 0 ? '' : e[i] === 1 ? `${p}` : `${p}^{${e[i]}}`))
      .filter(Boolean)
      .join('\\times')
    const count = e.reduce((s, x) => s * (x + 1), 1)
    return {
      id: 'hasard',
      label: 'Décomposition',
      statement: L`Décomposer $${fr(value)}$ en facteurs premiers et donner son nombre de diviseurs positifs.`,
      steps: [
        nums(L`Exposants de 2, 3, 5 et 7 dans la décomposition (0 si absent).`, ['2 :', '3 :', '5 :', '7 :'], e, L`$${fr(value)}=${tex}$`, { hint: 'Divise par 2 tant que possible, puis par 3, par 5, par 7.' }),
        num(L`Nombre de diviseurs : produit des (exposant + 1).`, count, L`$${e.map((x) => x + 1).join('\\times')}=${count}$`),
      ],
      conclusion: L`$${fr(value)}=${tex}$ a $${count}$ diviseurs positifs.`,
    }
  }
}

/* ---------- Chapitre 7 : numération ---------- */

function randomBase(): Problem {
  const base = pick([2, 3, 5, 7, 8])
  const value = randInt(base * 3, base ** 4)
  const digits: number[] = []
  for (let v = value; v > 0; v = Math.floor(v / base)) digits.unshift(v % base)
  const written = digits.join('')
  const divisions: string[] = []
  for (let v = value; v > 0; v = Math.floor(v / base)) divisions.push(`${v}=${base}\\times${Math.floor(v / base)}+${v % base}`)
  return Math.random() < 0.5
    ? {
        id: 'hasard',
        label: 'Changement de base',
        statement: L`Écrire $${value}$ en base ${base}.`,
        steps: [num(L`Divisions successives par ${base} ; les restes lus de bas en haut forment l'écriture. Tape les chiffres (ex. 13000).`, written, L`$${divisions.join('\\ ;\\ ')}$`)],
        conclusion: L`$${value}=(${written})_{${base}}$.`,
      }
    : {
        id: 'hasard',
        label: 'Changement de base',
        statement: L`Écrire $(${written})_{${base}}$ en base 10.`,
        steps: [num(L`Somme des chiffres multipliés par les puissances de ${base}.`, value, L`$${digits.map((d, i) => `${d}\\times${base}^{${digits.length - 1 - i}}`).join('+')}=${value}$`)],
        conclusion: L`$(${written})_{${base}}=${value}$.`,
      }
}

export const ARITHMETIQUE_GENERATORS: Record<string, Generator[]> = {
  'arithmetique/division-euclidienne': [{ label: 'Division euclidienne', make: randomDivision }],
  'arithmetique/pgcd-ppcm': [{ label: 'PGCD et PPCM', make: randomPgcdPpcm }],
  'arithmetique/gauss': [{ label: 'Équation ax = by', make: randomGauss }],
  'arithmetique/nombres-premiers': [{ label: 'Décomposition', make: randomFactorization }],
  'arithmetique/numeration': [{ label: 'Changement de base', make: randomBase }],
}

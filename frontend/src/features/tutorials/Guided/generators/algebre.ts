/**
 * Algèbre : exercices tirés au hasard, chapitre par chapitre. Ils sont calculés dans le navigateur :
 * ce sont des méthodes, pas le contenu du cours (celui-ci est servi par l'API, voir ../content).
 */
import { cplx, num, nums, type Generator, type Problem } from '../types'
import { coefVar, cx, frac, fracAnswer, n, p, pick, poly, randInt, randNonZero, termVar } from '../tex'

const L = String.raw

/* ---------- Chapitre 1 : second degré ---------- */

function randomTrinome(): Problem {
  const a = pick([1, 1, 2, -1, 3])
  let r1 = randInt(-6, 6)
  let r2 = randInt(-6, 6)
  if (r1 === r2) r2 = r1 + randNonZero(1, 4)
  if (r1 > r2) [r1, r2] = [r2, r1]
  const b = -a * (r1 + r2)
  const c = a * r1 * r2
  const delta = b * b - 4 * a * c
  return {
    id: 'hasard',
    label: 'Trinôme',
    statement: L`Résoudre $${poly([a, b, c])}=0$.`,
    steps: [
      num(L`Calcule le discriminant $\Delta=b^2-4ac$ avec $a=${n(a)}$, $b=${n(b)}$, $c=${n(c)}$.`, delta, L`$\Delta=${p(b)}^2-4\times${p(a)}\times${p(c)}=${delta}$`, {
        hint: L`Attention aux signes : $b^2$ est toujours positif.`,
      }),
      nums(L`$\Delta>0$ : donne les deux racines $x=\dfrac{-b\pm\sqrt\Delta}{2a}$.`, ['$x_1=$', '$x_2=$'], [r1, r2], L`$\sqrt\Delta=${Math.sqrt(delta)}$ : $x=\dfrac{${-b}\pm${Math.sqrt(delta)}}{${2 * a}}$, soit $${r1}$ et $${r2}$.`, {
        unordered: true,
      }),
    ],
    conclusion: L`$\mathcal S=\{${r1}\,;\,${r2}\}$. Vérification : $x_1+x_2=${r1 + r2}=-\dfrac ba$ ✓.`,
  }
}

/* ---------- Chapitre 2 : complexes, forme algébrique ---------- */

function randomQuotient(): Problem {
  // q = (a+ib)/(c+id) avec un résultat entier : on part du résultat
  const [qa, qb] = [randNonZero(-4, 4), randNonZero(-4, 4)]
  const [c, d] = [randNonZero(-3, 3), randNonZero(-3, 3)]
  const a = qa * c - qb * d
  const b = qa * d + qb * c
  const m = c * c + d * d
  return {
    id: 'hasard',
    label: 'Quotient',
    statement: L`Écrire $\dfrac{${cx(a, b)}}{${cx(c, d)}}$ sous forme algébrique.`,
    steps: [
      cplx(L`Multiplie le numérateur par le conjugué du dénominateur : $(${cx(a, b)})(${cx(c, -d)})=\;?$`, a * c + b * d, b * c - a * d, L`$(${cx(a, b)})(${cx(c, -d)})=${cx(a * c + b * d, b * c - a * d)}$`, {
        hint: L`$(a+ib)(c-id)=(ac+bd)+i(bc-ad)$.`,
      }),
      num(L`Calcule le dénominateur $(${cx(c, d)})(${cx(c, -d)})=|${cx(c, d)}|^2$.`, m, L`$${p(c)}^2+${p(d)}^2=${m}$`),
      cplx(L`Divise : $\dfrac{${cx(a * c + b * d, b * c - a * d)}}{${m}}=\;?$`, qa, qb, L`$\dfrac{${cx(a, b)}}{${cx(c, d)}}=${cx(qa, qb)}$`),
    ],
    conclusion: L`$\dfrac{${cx(a, b)}}{${cx(c, d)}}=${cx(qa, qb)}$.`,
  }
}

/* ---------- Chapitre 3 : forme trigonométrique et exponentielle ---------- */

const ANGLES: { k: number; tex: string; value: string }[] = [
  { k: 1, tex: L`\frac{\pi}{6}`, value: 'pi/6' },
  { k: 2, tex: L`\frac{\pi}{3}`, value: 'pi/3' },
  { k: 3, tex: L`\frac{\pi}{2}`, value: 'pi/2' },
  { k: 4, tex: L`\frac{2\pi}{3}`, value: '2pi/3' },
  { k: 5, tex: L`\frac{5\pi}{6}`, value: '5pi/6' },
  { k: -1, tex: L`-\frac{\pi}{6}`, value: '-pi/6' },
  { k: -2, tex: L`-\frac{\pi}{3}`, value: '-pi/3' },
  { k: -4, tex: L`-\frac{2\pi}{3}`, value: '-2pi/3' },
  { k: -5, tex: L`-\frac{5\pi}{6}`, value: '-5pi/6' },
]

/** r·cos ou r·sin d'un multiple de π/6, r pair : un entier ou un entier fois √3. */
function partTex(r: number, k: number, part: 'cos' | 'sin'): { tex: string; value: string; num: number } {
  const v = r * (part === 'cos' ? Math.cos((k * Math.PI) / 6) : Math.sin((k * Math.PI) / 6))
  const rounded = Math.round(v)
  if (Math.abs(v - rounded) < 1e-9) return { tex: n(rounded), value: String(rounded), num: rounded }
  const m = Math.round(v / Math.sqrt(3))
  const tex = `${m < 0 ? '-' : ''}${Math.abs(m) === 1 ? '' : Math.abs(m)}\\sqrt3`
  return { tex, value: `${m}*sqrt(3)`, num: v }
}

function randomExpForm(): Problem {
  const r = pick([2, 4, 6])
  const angle = pick(ANGLES)
  const re = partTex(r, angle.k, 'cos')
  const im = partTex(r, angle.k, 'sin')
  const imTex = im.num === 0 ? '' : `${im.num < 0 ? '-' : re.num === 0 ? '' : '+'}${im.tex.replace(/^-/, '') === '1' ? '' : im.tex.replace(/^-/, '')}i`
  const z = `${re.num === 0 ? '' : re.tex}${imTex}`
  return {
    id: 'hasard',
    label: 'Forme exponentielle',
    statement: L`Écrire $z=${z}$ sous forme exponentielle.`,
    steps: [
      num(L`Calcule le module $|z|=\sqrt{a^2+b^2}$.`, r, L`$|z|=${r}$`),
      num(L`Donne un argument $\theta\in\,]-\pi,\pi]$ : $\cos\theta=\dfrac a{|z|}$ et $\sin\theta=\dfrac b{|z|}$ (tape par ex. 2pi/3).`, angle.value, L`$\cos\theta=\dfrac{${re.tex}}{${r}}$ et $\sin\theta=\dfrac{${im.tex}}{${r}}$ : $\theta=${angle.tex}$`, {
        hint: 'Repère le quadrant grâce aux signes de a et de b.',
      }),
    ],
    conclusion: L`$z=${r}e^{${angle.k < 0 ? '-' : ''}i${angle.tex.replace(/^-/, '')}}$.`,
  }
}

/* ---------- Chapitre 4 : suites ---------- */

function randomArithmetic(): Problem {
  const u0 = randInt(-5, 10)
  const r = randNonZero(-4, 6)
  const k = randInt(8, 20)
  const uk = u0 + k * r
  const sum = ((k + 1) * (u0 + uk)) / 2
  return {
    id: 'hasard',
    label: 'Suite arithmétique',
    statement: L`Suite arithmétique : $u_0=${u0}$, $r=${r}$. Calculer $u_{${k}}$ et $S=u_0+\dots+u_{${k}}$.`,
    steps: [
      num(L`$u_n=u_0+nr$ : calcule $u_{${k}}$.`, uk, L`$u_{${k}}=${u0}+${k}\times${r < 0 ? `(${r})` : r}=${uk}$`),
      num(L`Combien de termes dans la somme ?`, k + 1, L`De $u_0$ à $u_{${k}}$ : $${k + 1}$ termes.`),
      num(L`$S=\text{nombre de termes}\times\dfrac{\text{premier}+\text{dernier}}{2}$.`, sum, L`$S=\dfrac{${k + 1}\times(${u0}+${uk < 0 ? `(${uk})` : uk})}{2}=${n(sum)}$`),
    ],
    conclusion: L`$u_{${k}}=${uk}$ et $S=${n(sum)}$.`,
  }
}

function randomGeometric(): Problem {
  const u0 = randNonZero(-3, 5)
  const q = pick([2, 3, -2, 2, 3])
  const k = randInt(4, 7)
  const uk = u0 * q ** k
  const sum = (u0 * (1 - q ** (k + 1))) / (1 - q)
  return {
    id: 'hasard',
    label: 'Suite géométrique',
    statement: L`Suite géométrique : $u_0=${u0}$, $q=${q}$. Calculer $u_{${k}}$ et $S=u_0+\dots+u_{${k}}$.`,
    steps: [
      num(L`$u_n=u_0q^n$ : calcule $u_{${k}}$.`, uk, L`$u_{${k}}=${u0}\times${q < 0 ? `(${q})` : q}^{${k}}=${uk}$`),
      num(L`$S=u_0\dfrac{1-q^{n+1}}{1-q}$ (ici $n+1=${k + 1}$ termes).`, sum, L`$S=${u0}\times\dfrac{1-${q < 0 ? `(${q})` : q}^{${k + 1}}}{1-${q < 0 ? `(${q})` : q}}=${n(sum)}$`),
    ],
    conclusion: L`$u_{${k}}=${uk}$ et $S=${n(sum)}$.`,
  }
}

/* ---------- Chapitre 5 : matrices 2×2 ---------- */

function randomSystem(): Problem {
  for (;;) {
    const [a, b, c, d] = [randNonZero(-4, 5), randNonZero(-4, 5), randNonZero(-4, 5), randNonZero(-4, 5)]
    const det = a * d - b * c
    if (det === 0) continue
    const [x, y] = [randInt(-5, 5), randInt(-5, 5)]
    const e = a * x + b * y
    const f = c * x + d * y
    return {
      id: 'hasard',
      label: 'Système 2×2',
      statement: L`Résoudre $\begin{cases}${coefVar(a, 'x')}${termVar(b, 'y')}=${e}\\${coefVar(c, 'x')}${termVar(d, 'y')}=${f}\end{cases}$`,
      steps: [
        num(L`Calcule le déterminant $ad-bc$.`, det, L`$\det=${p(a)}\times${p(d)}-${p(b)}\times${p(c)}=${det}$ : solution unique.`),
        num(L`$x=\dfrac{ed-bf}{\det}$ (Cramer).`, x, L`$x=\dfrac{${e * d - b * f}}{${det}}=${x}$`),
        num(L`$y=\dfrac{af-ce}{\det}$.`, y, L`$y=\dfrac{${a * f - c * e}}{${det}}=${y}$`),
      ],
      conclusion: L`$(x,y)=(${x}\,;\,${y})$. Vérifie en remplaçant dans les deux équations.`,
    }
  }
}

/* ---------- Chapitre 6 : statistiques ---------- */

function randomSeries(): Problem {
  for (;;) {
    const xs = Array.from({ length: 5 }, () => randInt(4, 20))
    const sum = xs.reduce((s, x) => s + x, 0)
    if (sum % 5 !== 0) continue
    const mean = sum / 5
    const sq = xs.reduce((s, x) => s + (x - mean) ** 2, 0)
    return {
      id: 'hasard',
      label: 'Moyenne et variance',
      statement: L`Moyenne et variance de la série $${xs.join(',\\ ')}$.`,
      steps: [
        num(L`Calcule la moyenne $\bar x$.`, mean, L`$\bar x=\dfrac{${sum}}{5}=${mean}$`),
        num(L`Calcule $\sum(x_i-\bar x)^2$.`, sq, L`$${xs.map((x) => `(${x}-${mean})^2`).join('+')}=${sq}$`),
        num(L`Déduis-en la variance $V=\dfrac1N\sum(x_i-\bar x)^2$.`, `${sq}/5`, L`$V=\dfrac{${sq}}{5}=${n(sq / 5)}$`),
      ],
      conclusion: L`$\bar x=${mean}$ et $V=${n(sq / 5)}$ ($\sigma=\sqrt V\approx${n(Math.round(Math.sqrt(sq / 5) * 100) / 100)}$).`,
    }
  }
}

/* ---------- Chapitre 7 : variables aléatoires, loi binomiale ---------- */

const binom = (n: number, k: number): number => (k === 0 ? 1 : (binom(n, k - 1) * (n - k + 1)) / k)

function randomBinomial(): Problem {
  const N = randInt(3, 6)
  const k = randInt(1, N - 1)
  const p = pick([0.5, 0.2, 0.3, 0.4])
  const c = binom(N, k)
  const prob = c * p ** k * (1 - p) ** (N - k)
  return {
    id: 'hasard',
    label: 'Loi binomiale',
    statement: L`$X\sim\mathcal B(${N}\,;${n(p)})$. Calculer $P(X=${k})$ et $E(X)$.`,
    steps: [
      num(L`Calcule $\binom{${N}}{${k}}$.`, c, L`$\binom{${N}}{${k}}=${c}$`),
      num(L`$P(X=${k})=\binom{${N}}{${k}}p^{${k}}(1-p)^{${N - k}}$ (4 décimales au moins).`, prob, L`$P(X=${k})=${c}\times${n(p)}^{${k}}\times${n(1 - p)}^{${N - k}}\approx${n(Math.round(prob * 1e4) / 1e4)}$`),
      num(L`$E(X)=np$.`, N * p, L`$E(X)=${N}\times${n(p)}=${n(N * p)}$`),
    ],
    conclusion: L`$P(X=${k})\approx${n(Math.round(prob * 1e4) / 1e4)}$ et $E(X)=${n(N * p)}$.`,
  }
}

/* ---------- Chapitre 8 : matrices 3×3 ---------- */

function randomDet3(): Problem {
  const m = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => randInt(-3, 4)))
  const [[a, b, c], [d, e, f], [g, h, i]] = m
  const plus = a * e * i + b * f * g + c * d * h
  const minus = c * e * g + a * f * h + b * d * i
  const tex = m.map((r) => r.join('&')).join('\\\\')
  return {
    id: 'hasard',
    label: 'Déterminant 3×3',
    statement: L`Calculer le déterminant de $\begin{pmatrix}${tex}\end{pmatrix}$ (règle de Sarrus).`,
    steps: [
      num(L`Somme des trois produits « descendants » $aei+bfg+cdh$.`, plus, L`$${p(a)}\cdot${p(e)}\cdot${p(i)}+${p(b)}\cdot${p(f)}\cdot${p(g)}+${p(c)}\cdot${p(d)}\cdot${p(h)}=${plus}$`),
      num(L`Somme des trois produits « montants » $ceg+afh+bdi$.`, minus, L`$${p(c)}\cdot${p(e)}\cdot${p(g)}+${p(a)}\cdot${p(f)}\cdot${p(h)}+${p(b)}\cdot${p(d)}\cdot${p(i)}=${minus}$`),
      num(L`Déterminant = première somme − seconde.`, plus - minus, L`$\det=${plus}-${minus < 0 ? `(${minus})` : minus}=${plus - minus}$`),
    ],
    conclusion: L`$\det=${plus - minus}$ : la matrice ${plus - minus === 0 ? "n'est pas inversible" : 'est inversible'}.`,
  }
}

/* ---------- Chapitre 9 : lois continues ---------- */

function randomContinuous(): Problem {
  if (Math.random() < 0.5) {
    const a = randInt(0, 4)
    const b = a + randInt(2, 8)
    const c = randInt(a + 1, b - 1)
    return {
      id: 'hasard',
      label: 'Loi continue',
      statement: L`$X$ suit la loi uniforme sur $[${a},${b}]$. Calculer $P(X\le${c})$ et $E(X)$.`,
      steps: [
        num(L`$P(X\le${c})=\dfrac{${c}-${a}}{${b}-${a}}$.`, fracAnswer(c - a, b - a), L`$P(X\le${c})=${frac(c - a, b - a)}$`),
        num(L`$E(X)=\dfrac{a+b}2$.`, (a + b) / 2, L`$E(X)=${n((a + b) / 2)}$`),
      ],
      conclusion: L`$P(X\le${c})=${frac(c - a, b - a)}$ et $E(X)=${n((a + b) / 2)}$.`,
    }
  }
  const l = pick([0.5, 1, 2, 3])
  const t = pick([1, 2, 3])
  return {
    id: 'hasard',
    label: 'Loi continue',
    statement: L`$X$ suit la loi exponentielle de paramètre $${n(l)}$. Calculer $P(X>${t})$ et $E(X)$.`,
    steps: [
      num(L`$P(X>t)=e^{-\lambda t}$ (valeur exacte comme e^(-2) ou 4 décimales).`, `e^(-${l * t})`, L`$P(X>${t})=e^{-${n(l * t)}}\approx${n(Math.round(Math.exp(-l * t) * 1e4) / 1e4)}$`),
      num(L`$E(X)=\dfrac1\lambda$.`, 1 / l, L`$E(X)=${n(1 / l)}$`),
    ],
    conclusion: L`$P(X>${t})=e^{-${n(l * t)}}$ et $E(X)=${n(1 / l)}$.`,
  }
}

export const ALGEBRE_GENERATORS: Record<string, Generator[]> = {
  'algebre/second-degre': [{ label: 'Trinôme', make: randomTrinome }],
  'algebre/complexes-algebrique': [{ label: 'Quotient', make: randomQuotient }],
  'algebre/complexes-exponentielle': [{ label: 'Forme exponentielle', make: randomExpForm }],
  'algebre/suites': [
  { label: 'Suite arithmétique', make: randomArithmetic },
  { label: 'Suite géométrique', make: randomGeometric },
],
  'algebre/matrices': [{ label: 'Système 2×2', make: randomSystem }],
  'algebre/statistiques': [{ label: 'Moyenne et variance', make: randomSeries }],
  'algebre/variables-aleatoires': [{ label: 'Loi binomiale', make: randomBinomial }],
  'algebre/matrices-3x3': [{ label: 'Déterminant 3×3', make: randomDet3 }],
  'algebre/lois-continues': [{ label: 'Loi continue', make: randomContinuous }],
}

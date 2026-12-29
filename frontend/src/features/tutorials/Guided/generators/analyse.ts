/**
 * Analyse : exercices tirés au hasard, chapitre par chapitre. Ils sont calculés dans le navigateur :
 * ce sont des méthodes, pas le contenu du cours (celui-ci est servi par l'API, voir ../content).
 */
import { fx, num, nums, qcm, type Generator, type Problem } from '../types'
import { frac, fracAnswer, n, p, pick, plus, poly, randInt, randNonZero } from '../tex'

const L = String.raw

/* ---------- Chapitre 1 : limites et continuité ---------- */

function randomHomographic(): Problem {
  for (;;) {
    const [a, b, c, d] = [randNonZero(-5, 5), randInt(-6, 6), randNonZero(-3, 3), randInt(-6, 6)]
    if (a * d - b * c === 0) continue
    const num_ = `${a === 1 ? '' : a === -1 ? '-' : a}x${b ? (b > 0 ? `+${b}` : b) : ''}`
    const den = `${c === 1 ? '' : c === -1 ? '-' : c}x${d ? (d > 0 ? `+${d}` : d) : ''}`
    return {
      id: 'hasard',
      label: 'Asymptotes',
      statement: L`Donner les asymptotes de $f(x)=\dfrac{${num_}}{${den}}$.`,
      steps: [
        num(L`En $\pm\infty$, $f(x)$ se comporte comme le quotient des termes de plus haut degré : limite ?`, fracAnswer(a, c), L`$\lim_{\pm\infty}f=\dfrac{${a}}{${c}}=${frac(a, c)}$ : asymptote horizontale $y=${frac(a, c)}$.`),
        num(L`Le dénominateur s'annule en $x=\;?$ (le numérateur, lui, ne s'y annule pas).`, fracAnswer(-d, c), L`$${den}=0\iff x=${frac(-d, c)}$ : asymptote verticale $x=${frac(-d, c)}$.`),
      ],
      conclusion: L`Asymptotes : $y=${frac(a, c)}$ et $x=${frac(-d, c)}$.`,
    }
  }
}

/* ---------- Chapitre 2 : dérivation ---------- */

function randomTangent(): Problem {
  const [a, b, c] = [randNonZero(-3, 3), randInt(-5, 5), randInt(-5, 5)]
  const x0 = randInt(-3, 3)
  const f0 = a * x0 * x0 + b * x0 + c
  const d0 = 2 * a * x0 + b
  const k = f0 - d0 * x0
  return {
    id: 'hasard',
    label: 'Tangente',
    statement: L`Équation de la tangente à $f(x)=${poly([a, b, c])}$ au point d'abscisse $${x0}$.`,
    steps: [
      fx(L`Calcule $f'(x)$.`, `${2 * a}x+${b}`.replace('+-', '-'), L`$f'(x)=${poly([2 * a, b])}$`, { label: "$f'(x)=$" }),
      nums(L`Calcule $f(${x0})$ et $f'(${x0})$.`, [`$f(${x0})=$`, `$f'(${x0})=$`], [f0, d0], L`$f(${x0})=${f0}$ et $f'(${x0})=${d0}$`),
      fx(L`Tangente : $y=f'(a)(x-a)+f(a)$. Donne $y$ en fonction de $x$.`, `${d0}x+${k}`.replace('+-', '-'), L`$y=${d0}(x-${p(x0)})+${p(f0)}=${poly([d0, k])}$`, { label: '$y=$' }),
    ],
    conclusion: L`La tangente a pour équation $y=${poly([d0, k])}$.`,
  }
}

/* ---------- Chapitre 3 : ln et exp ---------- */

function randomExpEquation(): Problem {
  const a = randNonZero(-3, 3)
  const b = randInt(-4, 4)
  const c = pick([2, 3, 5, 7, 10])
  const lhs = `${a === 1 ? '' : a === -1 ? '-' : a}x${b ? (b > 0 ? `+${b}` : b) : ''}`
  return {
    id: 'hasard',
    label: 'Équation exponentielle',
    statement: L`Résoudre $e^{${lhs}}=${c}$.`,
    steps: [
      num(L`Applique $\ln$ : $${lhs}=\;?$`, `ln(${c})`, L`$e^X=${c}\iff X=\ln${c}$`, { hint: L`Tape ln(${c}).` }),
      num(L`Isole $x$ (valeur exacte ou approchée).`, `(ln(${c})-${p(b)})/${p(a)}`, L`$x=\dfrac{\ln${c}${b ? (b > 0 ? `-${b}` : `+${-b}`) : ''}}{${a}}\approx${n(Math.round(((Math.log(c) - b) / a) * 1000) / 1000)}$`, { exact: false }),
    ],
    conclusion: L`$x=\dfrac{\ln${c}${b ? (b > 0 ? `-${b}` : `+${-b}`) : ''}}{${a}}$.`,
  }
}

/* ---------- Chapitre 4 : intégration ---------- */

function randomIntegral(): Problem {
  const [a, b, c] = [randInt(-3, 3) * 3, randInt(-4, 4) * 2, randInt(-5, 5)]
  const coefs = a === 0 && b === 0 ? [3, 0, c] : [a, b, c]
  const lo = randInt(-2, 1)
  const hi = lo + randInt(1, 3)
  const F = (x: number) => (coefs[0] / 3) * x ** 3 + (coefs[1] / 2) * x ** 2 + coefs[2] * x
  const value = F(hi) - F(lo)
  const prim = `${coefs[0] / 3}x^3+${coefs[1] / 2}x^2+${coefs[2]}x`.replace(/\+-/g, '-')
  return {
    id: 'hasard',
    label: 'Intégrale',
    statement: L`Calculer $\int_{${lo}}^{${hi}}\left(${poly(coefs)}\right)dx$.`,
    steps: [
      fx(L`Donne une primitive $F$ de $${poly(coefs)}$.`, prim, L`$F(x)=${poly([coefs[0] / 3, coefs[1] / 2, coefs[2], 0])}$`, { label: '$F(x)=$', upToConstant: true }),
      nums(L`Calcule $F(${hi})$ et $F(${lo})$.`, [`$F(${hi})=$`, `$F(${lo})=$`], [F(hi), F(lo)], L`$F(${hi})=${n(F(hi))}$ et $F(${lo})=${n(F(lo))}$ (avec la primitive sans constante)`),
      num(L`Intégrale $=F(${hi})-F(${lo})$.`, value, L`$\int_{${lo}}^{${hi}}=${n(value)}$`),
    ],
    conclusion: L`$\int_{${lo}}^{${hi}}\left(${poly(coefs)}\right)dx=${n(value)}$.`,
  }
}

/* ---------- Chapitre 5 : équations différentielles ---------- */

function randomFirstOrder(): Problem {
  const a = randNonZero(-3, 3)
  const yp = randInt(-4, 4) // solution constante
  const b = -a * yp
  const y0 = yp + randNonZero(-4, 4)
  const C = y0 - yp
  return {
    id: 'hasard',
    label: "y' = ay + b",
    statement: L`Résoudre $y'=${a === 1 ? '' : a === -1 ? '-' : a}y${b ? (b > 0 ? `+${b}` : b) : ''}$ avec $y(0)=${y0}$.`,
    steps: [
      num(L`Solution constante : $0=${a}k+${p(b)}$, donc $k=\;?$`, yp, L`$k=-\dfrac ba=${yp}$`),
      qcm(L`Solutions générales :`, [L`$y=Ce^{${a}x}${plus(yp)}$`, L`$y=Ce^{${-a}x}${plus(yp)}$`, L`$y=C+e^{${a}x}$`], 0, L`$y=Ce^{${a}x}${plus(yp)}$, $C\in\mathbb R$`),
      num(L`$y(0)=${y0}$ : donne $C$.`, C, L`$C${plus(yp)}=${y0}$ donc $C=${C}$`),
      fx(L`Donne la solution.`, `${C}e^(${a}x)+${yp}`.replace('+-', '-'), L`$y=${C}e^{${a}x}${yp ? (yp > 0 ? `+${yp}` : yp) : ''}$`, { label: '$y(x)=$', domain: [-1, 1] }),
    ],
    conclusion: L`$y(x)=${C}e^{${a}x}${yp ? (yp > 0 ? `+${yp}` : yp) : ''}$.`,
  }
}

/* ---------- Chapitre 6 : étude de fonctions et convexité ---------- */

function randomCubic(): Problem {
  let r1 = randInt(-3, 3)
  let r2 = randInt(-3, 3)
  while ((r1 + r2) % 2 !== 0 || r1 === r2) r2 = randInt(-3, 3)
  if (r1 > r2) [r1, r2] = [r2, r1]
  const b = (-3 * (r1 + r2)) / 2
  const c = 3 * r1 * r2
  const f = (x: number) => x ** 3 + b * x * x + c * x
  return {
    id: 'hasard',
    label: 'Variations',
    statement: L`Étudier les variations de $f(x)=${poly([1, b, c, 0])}$.`,
    steps: [
      fx(L`Calcule $f'(x)$.`, `3x^2+${2 * b}x+${c}`.replace(/\+-/g, '-'), L`$f'(x)=${poly([3, 2 * b, c])}=3(x-${p(r1)})(x-${p(r2)})$`, { label: "$f'(x)=$" }),
      nums(L`Racines de $f'$ ?`, ['', ''], [r1, r2], L`$x=${r1}$ et $x=${r2}$`, { unordered: true }),
      qcm(L`$f'$ est positive à l'extérieur des racines. Donc $f$…`, [L`a un maximum local en $${r1}$ et un minimum local en $${r2}$`, L`a un minimum local en $${r1}$ et un maximum local en $${r2}$`, 'est croissante sur ℝ'], 0, L`$f$ croît, décroît sur $[${r1},${r2}]$, puis croît.`),
      nums(L`Calcule $f(${r1})$ et $f(${r2})$.`, [`$f(${r1})=$`, `$f(${r2})=$`], [f(r1), f(r2)], L`Maximum local $f(${r1})=${n(f(r1))}$, minimum local $f(${r2})=${n(f(r2))}$.`),
    ],
    conclusion: L`$f$ est croissante sur $]-\infty,${r1}]$, décroissante sur $[${r1},${r2}]$, croissante sur $[${r2},+\infty[$.`,
  }
}

export const ANALYSE_GENERATORS: Record<string, Generator[]> = {
  'analyse/limites': [{ label: 'Asymptotes', make: randomHomographic }],
  'analyse/derivation': [{ label: 'Tangente', make: randomTangent }],
  'analyse/ln-exp': [{ label: 'Équation exponentielle', make: randomExpEquation }],
  'analyse/integration': [{ label: 'Intégrale', make: randomIntegral }],
  'analyse/equations-differentielles': [{ label: "y' = ay + b", make: randomFirstOrder }],
  'analyse/etude-fonctions': [{ label: 'Variations', make: randomCubic }],
}

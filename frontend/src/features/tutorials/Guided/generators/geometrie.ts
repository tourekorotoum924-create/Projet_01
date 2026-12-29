/**
 * Géométrie : exercices tirés au hasard, chapitre par chapitre. Ils sont calculés dans le navigateur :
 * ce sont des méthodes, pas le contenu du cours (celui-ci est servi par l'API, voir ../content).
 */
import { cplx, num, nums, type Generator, type Problem } from '../types'
import { coefVar, cx, frac, fracAnswer, n, p, pick, randInt, randNonZero, termVar } from '../tex'

const L = String.raw

/* ---------- Chapitre 1 : produit scalaire ---------- */

function randomAngle(): Problem {
  for (;;) {
    const [a, b, c, d] = [randInt(-4, 4), randInt(-4, 4), randInt(-4, 4), randInt(-4, 4)]
    if ((a === 0 && b === 0) || (c === 0 && d === 0)) continue
    const dot = a * c + b * d
    const nu = a * a + b * b
    const nv = c * c + d * d
    const angle = (Math.acos(dot / Math.sqrt(nu * nv)) * 180) / Math.PI
    return {
      id: 'hasard',
      label: 'Angle de deux vecteurs',
      statement: L`Angle entre $\vec u(${a},${b})$ et $\vec v(${c},${d})$.`,
      steps: [
        num(L`Calcule $\vec u\cdot\vec v=xx'+yy'$.`, dot, L`$\vec u\cdot\vec v=${p(a)}\times${p(c)}+${p(b)}\times${p(d)}=${dot}$`),
        nums(L`Calcule $\|\vec u\|$ et $\|\vec v\|$ (tape sqrt(…) si besoin).`, [L`$\|\vec u\|=$`, L`$\|\vec v\|=$`], [`sqrt(${nu})`, `sqrt(${nv})`], L`$\|\vec u\|=\sqrt{${nu}}$ et $\|\vec v\|=\sqrt{${nv}}$`),
        num(L`$\cos\theta=\dfrac{\vec u\cdot\vec v}{\|\vec u\|\|\vec v\|}$ : calcule-le.`, `${dot}/sqrt(${nu * nv})`, L`$\cos\theta=\dfrac{${dot}}{\sqrt{${nu * nv}}}\approx${n(Math.round((dot / Math.sqrt(nu * nv)) * 1000) / 1000)}$`),
        num(L`Donne $\theta$ en degrés (deux décimales).`, angle, L`$\theta\approx${n(Math.round(angle * 100) / 100)}^\circ$`, { exact: false }),
      ],
      conclusion: L`L'angle vaut environ $${n(Math.round(angle * 10) / 10)}^\circ$.`,
    }
  }
}

/* ---------- Chapitre 3 : espace ---------- */

function randomPlaneDistance(): Problem {
  const normals: [number, number, number, number][] = [
    [1, 2, 2, 3],
    [2, -1, 2, 3],
    [2, 3, 6, 7],
    [1, -2, 2, 3],
    [4, 4, 2, 6],
  ]
  const [a, b, c, norm] = pick(normals)
  const d = randInt(-9, 9)
  const [x, y, z] = [randInt(-3, 3), randInt(-3, 3), randInt(-3, 3)]
  const v = a * x + b * y + c * z + d
  const eq = `${coefVar(a, 'x')}${termVar(b, 'y')}${termVar(c, 'z')}${d === 0 ? '' : d < 0 ? d : `+${d}`}=0`
  return {
    id: 'hasard',
    label: 'Distance à un plan',
    statement: L`Distance du point $A(${x},${y},${z})$ au plan $${eq}$.`,
    steps: [
      num(L`Calcule $ax_A+by_A+cz_A+d$.`, v, L`$${a}\times${p(x)}+${p(b)}\times${p(y)}+${c}\times${p(z)}+${p(d)}=${v}$`),
      num(L`Calcule $\sqrt{a^2+b^2+c^2}$.`, norm, L`$\sqrt{${a * a}+${b * b}+${c * c}}=${norm}$`),
      num(L`Distance $=\dfrac{|ax_A+by_A+cz_A+d|}{\sqrt{a^2+b^2+c^2}}$.`, fracAnswer(Math.abs(v), norm), L`$d=\dfrac{${Math.abs(v)}}{${norm}}=${frac(Math.abs(v), norm)}$`),
    ],
    conclusion: L`La distance vaut $${frac(Math.abs(v), norm)}$${v === 0 ? ' : A est dans le plan' : ''}.`,
  }
}

/* ---------- Chapitre 4 : barycentres ---------- */

function randomBarycentre(): Problem {
  const [a, b] = [randInt(1, 4), randNonZero(-2, 4)]
  if (a + b === 0) return randomBarycentre()
  const A = [randInt(-4, 4), randInt(-4, 4)]
  const B = [randInt(-4, 4), randInt(-4, 4)]
  const s = a + b
  const gx = `(${a * A[0]}+${b * B[0]})/${s}`
  const gy = `(${a * A[1]}+${b * B[1]})/${s}`
  return {
    id: 'hasard',
    label: 'Barycentre',
    statement: L`Coordonnées du barycentre de $(A,${a}),(B,${b})$ avec $A(${A[0]},${A[1]})$ et $B(${B[0]},${B[1]})$.`,
    steps: [
      num(L`Somme des poids ?`, s, L`$${a}+${p(b)}=${s}$`),
      nums(L`$x_G=\dfrac{ax_A+bx_B}{a+b}$ et $y_G=\dfrac{ay_A+by_B}{a+b}$.`, ['$x_G=$', '$y_G=$'], [gx, gy], L`$G\left(${frac(a * A[0] + b * B[0], s)}\,;\,${frac(a * A[1] + b * B[1], s)}\right)$`),
    ],
    conclusion: L`$G\left(${frac(a * A[0] + b * B[0], s)}\,;\,${frac(a * A[1] + b * B[1], s)}\right)$.`,
  }
}

/* ---------- Chapitre 5 : droites et cercles ---------- */

function randomPointLine(): Problem {
  const lines: [number, number, number][] = [
    [3, 4, 5],
    [4, -3, 5],
    [5, 12, 13],
    [6, 8, 10],
    [1, 1, 0],
  ]
  const [a, b, norm] = pick(lines)
  const c = randInt(-10, 10)
  const [x, y] = [randInt(-5, 5), randInt(-5, 5)]
  const v = a * x + b * y + c
  const normValue = norm || 'sqrt(2)'
  const normTex = norm ? String(norm) : '\\sqrt2'
  return {
    id: 'hasard',
    label: 'Distance point-droite',
    statement: L`Distance du point $A(${x},${y})$ à la droite $${coefVar(a, 'x')}${termVar(b, 'y')}${c === 0 ? '' : c < 0 ? c : `+${c}`}=0$.`,
    steps: [
      num(L`Calcule $ax_A+by_A+c$.`, v, L`$${a}\times${p(x)}+${p(b)}\times${p(y)}+${p(c)}=${v}$`),
      num(L`Calcule $\sqrt{a^2+b^2}$.`, normValue, L`$\sqrt{${a * a}+${b * b}}=${normTex}$`),
      num(L`Distance $=\dfrac{|ax_A+by_A+c|}{\sqrt{a^2+b^2}}$.`, typeof normValue === 'number' ? fracAnswer(Math.abs(v), normValue) : `${Math.abs(v)}/${normValue}`, L`$d=\dfrac{${Math.abs(v)}}{${normTex}}$`),
    ],
    conclusion: L`$d=\dfrac{${Math.abs(v)}}{${normTex}}\approx${n(Math.round((Math.abs(v) / (norm || Math.SQRT2)) * 1000) / 1000)}$.`,
  }
}

/* ---------- Chapitre 6 : coniques ---------- */

function randomEllipse(): Problem {
  const [a, b, c] = pick([
    [5, 4, 3],
    [5, 3, 4],
    [13, 12, 5],
    [10, 6, 8],
    [10, 8, 6],
    [17, 15, 8],
  ])
  return {
    id: 'hasard',
    label: 'Ellipse',
    statement: L`Ellipse de foyers $(\pm${c},0)$ et de demi-grand axe $a=${a}$ : équation et excentricité ?`,
    steps: [
      num(L`Calcule $b^2=a^2-c^2$.`, b * b, L`$b^2=${a * a}-${c * c}=${b * b}$`),
      num(L`Excentricité $e=\dfrac ca$.`, fracAnswer(c, a), L`$e=${frac(c, a)}$`),
    ],
    conclusion: L`$\dfrac{x^2}{${a * a}}+\dfrac{y^2}{${b * b}}=1$ et $e=${frac(c, a)}$.`,
  }
}

/* ---------- Chapitre 7 : similitudes indirectes ---------- */

function randomIndirect(): Problem {
  const [a1, a2] = [randInt(-2, 2), randNonZero(-2, 2)]
  const [b1, b2] = [randInt(-3, 3), randInt(-3, 3)]
  const [x, y] = [randNonZero(-3, 3), randNonZero(-3, 3)]
  // a·z̄ : (a1 + i a2)(x − i y)
  const pr = a1 * x + a2 * y
  const pi = a2 * x - a1 * y
  return {
    id: 'hasard',
    label: 'Image par z′ = a z̄ + b',
    statement: L`Image du point d'affixe $z=${cx(x, y)}$ par $z'=(${cx(a1, a2)})\bar z${b1 || b2 ? `+(${cx(b1, b2)})` : ''}$.`,
    steps: [
      cplx(L`Calcule $\bar z$.`, x, -y, L`$\bar z=${cx(x, -y)}$`),
      cplx(L`Calcule $(${cx(a1, a2)})\,\bar z$.`, pr, pi, L`$(${cx(a1, a2)})(${cx(x, -y)})=${cx(pr, pi)}$`, { hint: L`$(a+ib)(c+id)=(ac-bd)+i(ad+bc)$.` }),
      cplx(L`Ajoute $b$.`, pr + b1, pi + b2, L`$z'=${cx(pr + b1, pi + b2)}$`),
    ],
    conclusion: L`$z'=${cx(pr + b1, pi + b2)}$.`,
  }
}

export const GEOMETRIE_GENERATORS: Record<string, Generator[]> = {
  'geometrie/produit-scalaire': [{ label: 'Angle de deux vecteurs', make: randomAngle }],
  'geometrie/espace': [{ label: 'Distance à un plan', make: randomPlaneDistance }],
  'geometrie/barycentres': [{ label: 'Barycentre', make: randomBarycentre }],
  'geometrie/droites-cercles': [{ label: 'Distance point-droite', make: randomPointLine }],
  'geometrie/coniques': [{ label: 'Ellipse', make: randomEllipse }],
  'geometrie/similitudes-indirectes': [{ label: 'Image par z′ = a z̄ + b', make: randomIndirect }],
}

/**
 * Programme de Terminale C couvert par les sujets de bac : les chapitres des quatre cours du site.
 * Chaque question d'un sujet est rattachée à une ou plusieurs de ces notions (types.ts, NotionId).
 * Dans le site : sert aux filtres de la page et au tableau de couverture.
 */
import type { NotionId } from './types'

export interface Notion {
  id: NotionId
  course: 'Arithmétique' | 'Algèbre' | 'Analyse' | 'Géométrie'
  label: string
}

const arith: [number, string][] = [
  [1, 'Divisibilité et division euclidienne'],
  [2, 'PGCD, PPCM, algorithme d’Euclide'],
  [3, 'Bézout et Gauss'],
  [4, 'Nombres premiers'],
  [5, 'Congruences'],
  [6, 'Équations diophantiennes'],
  [7, 'Numération'],
]
const alg: [number, string][] = [
  [1, 'Polynômes, second degré'],
  [2, 'Complexes : forme algébrique'],
  [3, 'Complexes : forme exponentielle'],
  [4, 'Suites et récurrence'],
  [5, 'Matrices 2×2 et systèmes'],
  [6, 'Statistiques, ajustement affine'],
  [7, 'Variables aléatoires, loi binomiale'],
  [8, 'Matrices d’ordre 3'],
  [9, 'Lois continues'],
]
const ana: [number, string][] = [
  [1, 'Limites et continuité'],
  [2, 'Dérivation'],
  [3, 'Logarithme et exponentielle'],
  [4, 'Intégration'],
  [5, 'Équations différentielles'],
  [6, 'Étude de fonctions, convexité'],
]
const geo: [number, string][] = [
  [1, 'Produit scalaire'],
  [2, 'Transformations et complexes'],
  [3, 'Géométrie dans l’espace'],
  [4, 'Barycentres'],
  [5, 'Droites et cercles'],
  [6, 'Coniques'],
  [7, 'Similitudes indirectes'],
]

export const PROGRAMME: Notion[] = [
  ...arith.map(([n, label]) => ({ id: `arith.${n}` as NotionId, course: 'Arithmétique' as const, label })),
  ...alg.map(([n, label]) => ({ id: `alg.${n}` as NotionId, course: 'Algèbre' as const, label })),
  ...ana.map(([n, label]) => ({ id: `ana.${n}` as NotionId, course: 'Analyse' as const, label })),
  ...geo.map(([n, label]) => ({ id: `geo.${n}` as NotionId, course: 'Géométrie' as const, label })),
]

export const NOTION: Record<string, Notion> = Object.fromEntries(PROGRAMME.map((n) => [n.id, n]))

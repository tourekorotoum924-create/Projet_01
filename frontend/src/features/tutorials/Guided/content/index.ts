/**
 * Contenu de tous les chapitres d'exercices guidés. Lu UNIQUEMENT par le script d'export
 * (scripts/export-guided.ts) et par les tests : aucune page ne doit l'importer, sinon les exercices du
 * cours se retrouveraient en clair dans les fichiers publics du site (test « contenu hors du site »).
 */
import type { GuideContent } from '../types'
import { ALGEBRE } from './algebre'
import { ANALYSE } from './analyse'
import { ARITHMETIQUE } from './arithmetique'
import { GEOMETRIE } from './geometrie'
import { INDICES } from './indices'

/**
 * Ajoute à chaque étape les indices de indices/ quand elle n'en a pas déjà un : une chaîne (un seul indice)
 * ou une échelle (premier palier dans `hint`, les suivants dans `moreHints`).
 */
const withIndices = (g: GuideContent): GuideContent => ({
  ...g,
  problems: g.problems.map((p) => ({
    ...p,
    steps: p.steps.map((s, i) => {
      if (s.hint) return s
      const found = INDICES[`${g.path}/${p.id}/${i}`]
      if (!found) return s
      const [hint, ...moreHints] = typeof found === 'string' ? [found] : found
      return moreHints.length ? { ...s, hint, moreHints } : { ...s, hint }
    }),
  })),
})

export const GUIDE_CONTENT: GuideContent[] = [...ALGEBRE, ...ANALYSE, ...GEOMETRIE, ...ARITHMETIQUE].map(withIndices)

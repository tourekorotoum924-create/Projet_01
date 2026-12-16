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

export const GUIDE_CONTENT: GuideContent[] = [...ALGEBRE, ...ANALYSE, ...GEOMETRIE, ...ARITHMETIQUE]

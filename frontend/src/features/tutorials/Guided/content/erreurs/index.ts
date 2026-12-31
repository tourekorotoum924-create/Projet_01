/**
 * Exercices « Trouve l'erreur », un par chapitre, rangés par cours et repérés par le chemin du chapitre.
 * content/index.ts les insère dans chaque chapitre, après ses exercices et avant ses défis.
 */
import type { Problem } from '../../types'
import { ERREURS_ALGEBRE } from './algebre'
import { ERREURS_ANALYSE } from './analyse'
import { ERREURS_ARITHMETIQUE } from './arithmetique'
import { ERREURS_GEOMETRIE } from './geometrie'

export const ERREURS: Record<string, Problem> = {
  ...ERREURS_ALGEBRE,
  ...ERREURS_ANALYSE,
  ...ERREURS_ARITHMETIQUE,
  ...ERREURS_GEOMETRIE,
}

/** Exercices tirés au hasard, par chemin de chapitre (calculés dans le navigateur). */
import type { Generator } from '../types'
import { ALGEBRE_GENERATORS } from './algebre'
import { ANALYSE_GENERATORS } from './analyse'
import { ARITHMETIQUE_GENERATORS } from './arithmetique'
import { GEOMETRIE_GENERATORS } from './geometrie'

export const GENERATORS: Record<string, Generator[]> = {
  ...ALGEBRE_GENERATORS,
  ...ANALYSE_GENERATORS,
  ...GEOMETRIE_GENERATORS,
  ...ARITHMETIQUE_GENERATORS,
}

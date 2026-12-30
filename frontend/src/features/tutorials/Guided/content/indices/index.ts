/**
 * Indices des exercices guidés, rangés par cours. Clé : « chemin/exercice/numéro d'étape » (à partir de 0).
 * Un indice met sur la voie sans donner la réponse ; il s'affiche à la demande ou après deux erreurs.
 * Un indice écrit directement dans une étape (option `hint`) l'emporte sur celui d'ici.
 */
import { INDICES_ALGEBRE } from './algebre'
import { INDICES_ANALYSE } from './analyse'
import { INDICES_ARITHMETIQUE } from './arithmetique'
import { INDICES_GEOMETRIE } from './geometrie'

export const INDICES: Record<string, string> = {
  ...INDICES_ALGEBRE,
  ...INDICES_ANALYSE,
  ...INDICES_ARITHMETIQUE,
  ...INDICES_GEOMETRIE,
}

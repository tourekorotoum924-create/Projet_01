/**
 * Indices des exercices guidés, rangés par cours. Clé : « chemin/exercice/numéro d'étape » (à partir de 0).
 * Un indice met sur la voie sans donner la réponse ; il s'affiche à la demande ou après deux erreurs.
 * Une étape difficile peut recevoir une échelle (tableau) : du plus général (une question sur la notion)
 * au plus précis (la démarche, un premier calcul ou un exemple voisin), jamais la réponse elle-même.
 * Un indice écrit directement dans une étape (option `hint`) l'emporte sur celui d'ici.
 */
import { INDICES_ALGEBRE } from './algebre'
import { INDICES_ANALYSE } from './analyse'
import { INDICES_ARITHMETIQUE } from './arithmetique'
import { INDICES_GEOMETRIE } from './geometrie'

export type Indice = string | string[]

export const INDICES: Record<string, Indice> = {
  ...INDICES_ALGEBRE,
  ...INDICES_ANALYSE,
  ...INDICES_ARITHMETIQUE,
  ...INDICES_GEOMETRIE,
}

/**
 * Exercices « Trouve l'erreur » : la copie d'un élève, fausse à UNE ligne, que l'on corrige pas à pas.
 * Chaque chapitre en a un, placé après ses exercices (l'élève a déjà vu la bonne méthode) et avant les défis.
 * La copie est réaliste : l'erreur est une erreur fréquente, une seule, et les autres lignes sont justes
 * (une ligne qui en découle peut être fausse aussi : on demande donc la PREMIÈRE erreur).
 */
import { qcm, type Problem, type Step } from '../../types'

/** Les élèves qui rendent les copies, à tour de rôle d'un chapitre à l'autre. */
export const ELEVES = ['Namaké', 'Kamissa', 'Fanta', 'Sira', 'Binta', 'Abdoulaye'] as const

const NUMEROS = ['①', '②', '③', '④', '⑤', '⑥']

/** Échelle d'indices d'une étape : premier palier dans `hint`, les suivants dans `moreHints`. */
export const paliers = (step: Step, [hint, ...moreHints]: string[]): Step =>
  moreHints.length ? { ...step, hint, moreHints } : { ...step, hint }

interface Copie {
  qui: (typeof ELEVES)[number]
  /** ce que l'élève cherche, sans majuscule ni point : « résout $x^2-…=0$ » */
  tache: string
  /** les lignes de la copie, sans numéro */
  lignes: string[]
  /** indice (à partir de 0) de la première ligne fausse */
  fausse: number
  /** explication affichée une fois la ligne trouvée */
  pourquoi: string
  /** indices pour trouver la ligne */
  indicesLigne: string[]
  /** les étapes suivantes : vérifier, expliquer, corriger */
  etapes: Step[]
  conclusion: string
}

export const trouveErreur = (c: Copie): Problem => ({
  id: 'erreur',
  label: "Trouve l'erreur",
  statement: `${c.qui} ${c.tache}. Sa copie contient une erreur de raisonnement : trouve-la, explique-la, corrige-la.`,
  work: c.lignes.map((l, i) => `${NUMEROS[i]} ${l}`).join('\n'),
  steps: [
    paliers(
      qcm(
        'Quelle ligne contient la première erreur ?',
        c.lignes.map((_, i) => `La ligne ${NUMEROS[i]}`),
        c.fausse,
        c.pourquoi,
      ),
      c.indicesLigne,
    ),
    ...c.etapes,
  ],
  conclusion: c.conclusion,
})

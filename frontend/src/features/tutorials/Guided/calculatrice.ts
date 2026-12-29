/**
 * Logique de la calculatrice scientifique des exercices guidés (sans affichage, donc testable).
 *
 * Les touches écrivent dans le champ de réponse avec la même écriture que celle que lit `expr.ts`
 * (sin(…), ln(…), √(…), ^, π, e…) : ce que l'élève compose est donc exactement ce qui sera corrigé.
 * Le calcul passe par `evalNumber`, qui analyse l'expression en arbre : aucun code n'est exécuté.
 */
import { evalNumber, parse } from './expr'

/** Texte inséré par une touche ; `|` marque la place du curseur après insertion. */
export type Insertion = string

export interface Edition {
  texte: string
  /** Position du curseur après l'édition */
  curseur: number
}

/**
 * Insère `ajout` à la place de la sélection [debut, fin].
 * Pour une fonction (`sin(|)`) appliquée à une sélection non vide, la sélection devient l'argument :
 * sélectionner « 2x » puis appuyer sur sin donne « sin(2x) ».
 */
export function inserer(texte: string, debut: number, fin: number, ajout: Insertion): Edition {
  const d = Math.max(0, Math.min(debut, texte.length))
  const f = Math.max(d, Math.min(fin, texte.length))
  const selection = texte.slice(d, f)
  const marque = ajout.indexOf('|')
  let morceau: string
  let curseur: number
  if (marque === -1) {
    morceau = ajout
    curseur = d + morceau.length
  } else {
    const avant = ajout.slice(0, marque)
    const apres = ajout.slice(marque + 1)
    morceau = avant + selection + apres
    // Sans sélection : curseur à la place de la marque ; avec : après le tout
    curseur = selection ? d + morceau.length : d + avant.length
  }
  return { texte: texte.slice(0, d) + morceau + texte.slice(f), curseur }
}

/** Touche ⌫ : efface la sélection, sinon le caractère avant le curseur (ou un nom de fonction entier). */
export function effacer(texte: string, debut: number, fin: number): Edition {
  const d = Math.max(0, Math.min(debut, texte.length))
  const f = Math.max(d, Math.min(fin, texte.length))
  if (f > d) return { texte: texte.slice(0, d) + texte.slice(f), curseur: d }
  if (d === 0) return { texte, curseur: 0 }
  // « sin( », « ln( », « √( »… s'effacent d'un seul coup
  const fonction = /(sin|cos|tan|ln|exp|abs|√)\($/.exec(texte.slice(0, d))
  const n = fonction ? fonction[0].length : 1
  return { texte: texte.slice(0, d - n) + texte.slice(d), curseur: d - n }
}

/** Écrit un nombre à la française, 10 chiffres significatifs au plus : 1,609437912 ; 2,5e-7. */
export function formater(v: number): string {
  if (Object.is(v, -0)) v = 0
  if (Number.isInteger(v) && Math.abs(v) < 1e15) return String(v).replace('-', '−')
  let s = v.toPrecision(10)
  if (s.includes('e')) {
    const [m, e] = s.split('e')
    s = `${m.replace(/\.?0+$/, '')}×10^${Number(e)}`
  } else if (s.includes('.')) {
    s = s.replace(/\.?0+$/, '')
  }
  return s.replace('.', ',').replace(/-/g, '−')
}

export type Resultat = { ok: true; valeur: number; affichage: string } | { ok: false; message: string }

/** Touche = : valeur numérique de ce qui est écrit, ou la raison pour laquelle on ne peut pas calculer. */
export function calculer(texte: string, variables: readonly string[] = []): Resultat {
  if (!texte.trim()) return { ok: false, message: 'Tape un calcul.' }
  const v = evalNumber(texte)
  if (v !== null) return { ok: true, valeur: v, affichage: formater(v) }
  if (variables.length) {
    try {
      parse(texte, variables)
      return { ok: false, message: `L'expression contient ${variables.join(', ')} : pas de valeur numérique.` }
    } catch {
      /* illisible : message ci-dessous */
    }
  }
  try {
    parse(texte)
  } catch {
    return { ok: false, message: 'Calcul incomplet ou mal écrit (parenthèse oubliée ?).' }
  }
  return { ok: false, message: 'Calcul impossible (division par zéro, ln d’un nombre négatif…).' }
}

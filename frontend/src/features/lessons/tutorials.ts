/**
 * Lien « Revoir la méthode pas à pas » d'un exercice : la ligne « Tutoriel : <chemin> » renvoie vers le
 * stepper interactif servi sous /tutoriels/<chemin> (voir features/tutorials/catalog.ts). « <chemin>?ex=ex2 »
 * ouvre directement l'exercice ex2 d'un chapitre d'exercices guidés.
 */
import { TUTORIALS } from "../tutorials/catalog"

export { TUTORIALS }

/** « chapitre?ex=ex2 » -> chemin du tutoriel et paramètre d'exercice (ex2), qui ouvre directement cet exercice. */
const split = (link: string): { path: string; exercise: string | null } => {
  const [path, query = ""] = link.split("?", 2)
  const exercise = new URLSearchParams(query).get("ex")
  return { path, exercise: exercise && /^[a-z0-9-]+$/.test(exercise) ? exercise : null }
}

/** Intitulé du stepper (le chemin lui-même s'il n'est pas dans la liste). */
export const tutorialLabel = (link: string): string => TUTORIALS[split(link).path] ?? link

/** Adresse interne du stepper, ou null s'il n'existe pas (aucun bouton n'est alors affiché). */
export const tutorialUrl = (link: string): string | null => {
  const { path, exercise } = split(link)
  if (!Object.hasOwn(TUTORIALS, path)) return null
  return `/tutoriels/${path}${exercise ? `?ex=${exercise}` : ""}`
}

/**
 * Titre affiché d'un quiz. « Quiz : chapitre 1 » ne dit pas de quoi il parle, alors que sa description
 * commence par le sujet (« Divisibilité et division euclidienne. Seuil de réussite : 70 %. ») :
 * on affiche « Quiz : Divisibilité et division euclidienne », avec « Chapitre 1 » au-dessus.
 * Le seuil, déjà annoncé dans la ligne d'informations, est retiré de la description.
 */
const GENERIC = /^Quiz\s*:\s*(chapitre\s*\d+)\s*$/i
const THRESHOLD = /\s*Seuil de réussite\s*:\s*\d+(?:[,.]\d+)?\s*%\s*\.?/gi

export interface QuizHeading {
  title: string
  /** « Chapitre 1 », quand le titre d'origine ne donnait que le numéro */
  eyebrow: string | null
  description: string
}

export const quizHeading = (title: string, description = ""): QuizHeading => {
  const text = description.replace(THRESHOLD, "").trim()
  const generic = GENERIC.exec(title.trim())
  const subject = /^([^.!?]{3,80})[.!?](\s|$)/.exec(text)
  if (generic && subject) {
    const chapter = generic[1].replace(/\s+/g, " ")
    return {
      title: `Quiz : ${subject[1].trim()}`,
      eyebrow: chapter.charAt(0).toLocaleUpperCase("fr") + chapter.slice(1),
      description: text.slice(subject[0].length).trim(),
    }
  }
  return { title, eyebrow: null, description: text }
}

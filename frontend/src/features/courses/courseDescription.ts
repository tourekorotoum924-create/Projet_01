/**
 * Découpe la description d'un cours, écrite en texte libre, pour la mettre en page :
 *   Niveau : …          Durée estimée : …
 *   Objectifs pédagogiques            (suivi de lignes « • … »)
 *   Prérequis : …
 *   le reste (présentation du déroulé)
 * Une description qui ne suit pas ce modèle est rendue telle quelle (tout dans `rest`).
 */
export interface CourseDescription {
  level: string | null
  duration: string | null
  objectives: string[]
  prerequisites: string | null
  rest: string
}

const field = (lines: string[], label: RegExp): string | null => {
  const index = lines.findIndex((l) => label.test(l))
  if (index < 0) return null
  const value = lines[index].replace(label, "").trim()
  lines.splice(index, 1)
  return value || null
}

export const parseCourseDescription = (text: string): CourseDescription => {
  const lines = (text ?? "").split("\n")
  const level = field(lines, /^\s*Niveau\s*:\s*/i)
  const duration = field(lines, /^\s*Durée(?: estimée)?\s*:\s*/i)
  const prerequisites = field(lines, /^\s*Prérequis\s*:\s*/i)

  const objectives: string[] = []
  const start = lines.findIndex((l) => /^\s*Objectifs(?: pédagogiques)?\s*:?\s*$/i.test(l))
  if (start >= 0) {
    let end = start + 1
    while (end < lines.length && /^\s*[•\-*]\s+/.test(lines[end])) {
      objectives.push(lines[end].replace(/^\s*[•\-*]\s+/, "").trim())
      end++
    }
    lines.splice(start, end - start)
  }

  const rest = lines.join("\n").replace(/\n{3,}/g, "\n\n").trim()
  return { level, duration, objectives, prerequisites, rest }
}

/** Première phrase de la présentation (cartes du catalogue). */
export const firstSentence = (text: string): string => {
  const match = /^(.+?[.!?])(\s|$)/s.exec(text.trim())
  return (match ? match[1] : text).replace(/\s+/g, " ").trim()
}

/** « environ 13 heures, avec les exercices » -> « 13 h » (carte du catalogue). */
export const shortDuration = (duration: string | null): string | null => {
  const match = duration ? /(\d+(?:[,.]\d+)?)\s*h(?:eures?)?\b/i.exec(duration) : null
  return match ? `${match[1]} h` : null
}

/** « avancé (classe de Terminale C) » -> « Terminale C » ; jusqu'aux classes préparatoires -> « Terminale C → prépa ». */
export const shortLevel = (level: string | null): string | null => {
  if (!level) return null
  const grade = /Terminale\s+[A-Z]\b/.exec(level)?.[0]
  if (grade && /préparatoire|prépa/i.test(level)) return `${grade} → prépa`
  return grade ?? null
}

/** Ordre du catalogue : les cours de la classe d'abord (par titre), la préparation aux concours ensuite. */
export const catalogueRank = (title: string, level: string | null): number =>
  /concours|prépa/i.test(`${title} ${level ?? ""}`) ? 1 : 0

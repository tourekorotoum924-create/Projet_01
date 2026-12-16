/**
 * Analyse du contenu d'une leçon (texte brut) en blocs :
 *  - texte, avec formules LaTeX : $...$ en ligne, $$...$$ en bloc ;
 *  - indices : lignes « Indice 1 : ... », « Indice 2 : ... » (dévoilés un par un) ;
 *  - solution : de la ligne « —— SOLUTION —— » jusqu'à l'exercice, l'exemple ou le défi suivant (masquée) ;
 *  - tutoriel : ligne « Tutoriel : <chemin> » (bouton vers le stepper interactif correspondant), placée de
 *    préférence avant la solution ; écrite dans la solution, elle en est retirée et affichée avant elle.
 * Aucun changement n'est nécessaire dans les leçons déjà enregistrées.
 */

export type Block =
  | { type: "text"; text: string }
  | { type: "hints"; hints: string[] }
  | { type: "solution"; text: string }
  | { type: "tutorial"; path: string }

export type MathSegment =
  | { kind: "text"; value: string }
  | { kind: "inline"; value: string }
  | { kind: "display"; value: string }

const HINT = /^Indice\s+\d+\s*:\s*(.*)$/
const SOLUTION = /^[—–-]{2,}\s*SOLUTION\b.*$/
const HEADING = /^(EXERCICE|DÉFI|EXEMPLE)\b/
const TUTORIAL = /^Tutoriel\s*:\s*(\S+)\s*$/

export const parseLesson = (content: string): Block[] => {
  const lines = content.split("\n")
  const blocks: Block[] = []
  let buffer: string[] = []

  const flushText = () => {
    const text = buffer.join("\n").replace(/^\n+|\n+$/g, "")
    if (text) blocks.push({ type: "text", text })
    buffer = []
  }

  let i = 0
  while (i < lines.length) {
    const hint = HINT.exec(lines[i].trim())
    if (hint) {
      flushText()
      const hints: string[] = []
      let match: RegExpExecArray | null = hint
      while (match) {
        hints.push(match[1])
        i++
        match = i < lines.length ? HINT.exec(lines[i].trim()) : null
      }
      blocks.push({ type: "hints", hints })
      continue
    }

    const tutorial = TUTORIAL.exec(lines[i].trim())
    if (tutorial) {
      flushText()
      blocks.push({ type: "tutorial", path: tutorial[1] })
      i++
      continue
    }

    if (SOLUTION.test(lines[i].trim())) {
      flushText()
      i++
      const solution: string[] = []
      while (i < lines.length && !HEADING.test(lines[i].trim())) {
        const inside = TUTORIAL.exec(lines[i].trim())
        if (inside) blocks.push({ type: "tutorial", path: inside[1] })
        else solution.push(lines[i])
        i++
      }
      blocks.push({ type: "solution", text: solution.join("\n").trim() })
      continue
    }

    buffer.push(lines[i])
    i++
  }
  flushText()
  return blocks
}

// $$...$$ (bloc) ou $...$ (en ligne). Pour l'en ligne : pas d'espace juste après le $ ouvrant ni juste
// avant le $ fermant, et pas de chiffre juste après : « 5 $ et 6 $ » n'est donc pas pris pour une formule.
const MATH = /\$\$([\s\S]+?)\$\$|\$([^\s$](?:[^$\n]*?[^\s$])?)\$(?!\d)/g

export const splitMath = (text: string): MathSegment[] => {
  const segments: MathSegment[] = []
  let last = 0
  for (const match of text.matchAll(MATH)) {
    const start = match.index ?? 0
    if (start > last) segments.push({ kind: "text", value: text.slice(last, start) })
    if (match[1] !== undefined) segments.push({ kind: "display", value: match[1].trim() })
    else segments.push({ kind: "inline", value: match[2] })
    last = start + match[0].length
  }
  if (last < text.length) segments.push({ kind: "text", value: text.slice(last) })
  return segments
}

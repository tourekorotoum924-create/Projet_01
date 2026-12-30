/**
 * Analyse du contenu d'une leçon (texte brut) en blocs :
 *  - texte, avec formules LaTeX : $...$ en ligne, $$...$$ en bloc ;
 *  - indices : lignes « Indice 1 : ... », « Indice 2 : ... » (dévoilés un par un) ;
 *  - solution : de la ligne « —— SOLUTION —— » jusqu'à l'exercice, l'exemple ou le défi suivant (masquée) ;
 *  - tutoriel : ligne « Tutoriel : <chemin> » (bouton vers le stepper interactif correspondant), placée de
 *    préférence avant la solution ; écrite dans la solution, elle en est retirée et affichée avant elle ;
 *  - en-tête : ligne en capitales (« DÉFINITION », « THÉORÈME DE GAUSS », « EXERCICE 2 · Niveau moyen »,
 *    « DÉFI OR », « EXEMPLE 1 : … ») ou ligne « Exemples ». Le rendu en fait un encadré (définition, théorème,
 *    à retenir, attention, démonstration), une carte (exercice, exemple, défi) ou un sous-titre.
 * Aucun changement n'est nécessaire dans les leçons déjà enregistrées.
 */

export type HeadingKind =
  | "definition"
  | "theorem"
  | "retain"
  | "warning"
  | "proof"
  | "exercise"
  | "example"
  | "challenge"
  | "subtitle"

export interface Heading {
  kind: HeadingKind
  /** l'en-tête lui-même : « DÉFINITION », « EXERCICE 2 » */
  title: string
  /** ce qui suit « · », « : » ou « ( » : « Niveau moyen », « résoudre 3x + 5y = 1 » */
  detail: string
}

export type Block =
  | { type: "text"; text: string }
  | { type: "heading"; heading: Heading }
  | { type: "hints"; hints: string[] }
  | { type: "solution"; text: string }
  | { type: "tutorial"; path: string }

export type MathSegment =
  | { kind: "text"; value: string }
  | { kind: "inline"; value: string }
  | { kind: "display"; value: string }

const HINT = /^Indice\s+\d+\s*:\s*(.*)$/
const SOLUTION = /^[—–-]{2,}\s*SOLUTION\b.*$/
// Le mot qui ouvre l'en-tête (numéro « 3. » retiré) décide de sa forme ; « THÉORÈME » compte partout
const KINDS: [RegExp, HeadingKind][] = [
  [/^DÉFI\b/, "challenge"],
  [/^EXERCICE\b/, "exercise"],
  [/^(EXEMPLES?|PROBLÈME)\b/, "example"],
  [/^(DÉFINITIONS?|NOTATIONS?)\b/, "definition"],
  [/\bTHÉORÈME\b|^(PROPRIÉTÉS?|LEMME|COROLLAIRES?|FORMULES?|RÈGLES?|CONSÉQUENCES?|PRINCIPE|CRITÈRE)\b/, "theorem"],
  [/^(À RETENIR|MÉTHODES?|CONSEILS?|RÉSUMÉ|L['’]ESSENTIEL)\b/, "retain"],
  [/^(ATTENTION|ERREURS?|PIÈGES?)\b/, "warning"],
  [/^(DÉMONSTRATION|PREUVE|POURQUOI)\b/, "proof"],
]
const LOWER = /[a-zß-öø-ÿ]/
const MATH_SIGN = /[=≡×÷<>≤≥|∈]/

/** L'en-tête d'une ligne, ou null : capitales (au moins un mot de 3 lettres), sans minuscule ni calcul. */
export const headingOf = (raw: string): Heading | null => {
  const line = raw.trim()
  if (!line || line.length > 90 || SOLUTION.test(line)) return null
  if (/^Exemples?\s*:?$/.test(line)) return { kind: "subtitle", title: line.replace(/\s*:$/, ""), detail: "" }
  const cut = line.search(/\s+·\s+|\s+:\s*|\s+\(/)
  const title = (cut < 0 ? line : line.slice(0, cut)).trim()
  const detail = cut < 0 ? "" : line.slice(cut).replace(/^\s*[·:]\s*/, "").trim()
  if (!/^(\d+\.\s+)?[A-ZÀ-ÖØ-Þ]/.test(title) || LOWER.test(title) || MATH_SIGN.test(title)) return null
  if (!/[A-ZÀ-ÖØ-Þ]{3,}/.test(title)) return null
  const bare = title.replace(/^\d+\.\s+/, "")
  const kind = KINDS.find(([re]) => re.test(bare))?.[1] ?? "subtitle"
  return { kind, title, detail }
}

const isHeading = (line: string): boolean => headingOf(line) !== null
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
      while (i < lines.length && !isHeading(lines[i])) {
        const inside = TUTORIAL.exec(lines[i].trim())
        if (inside) blocks.push({ type: "tutorial", path: inside[1] })
        else solution.push(lines[i])
        i++
      }
      blocks.push({ type: "solution", text: solution.join("\n").trim() })
      continue
    }

    const heading = headingOf(lines[i])
    if (heading) {
      flushText()
      blocks.push({ type: "heading", heading })
      i++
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

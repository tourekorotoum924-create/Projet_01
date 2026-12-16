/** Un bouton de l'éditeur : texte inséré, `|` marque la position du curseur après insertion. */
export interface Snippet {
  label: string
  insert: string
}

export const SNIPPET_GROUPS: { title: string; items: Snippet[] }[] = [
  {
    title: "Structures",
    items: [
      { label: "Formule en ligne", insert: "$|$" },
      { label: "Formule en bloc", insert: "$$|$$" },
      { label: "a/b", insert: "\\frac{|}{}" },
      { label: "√", insert: "\\sqrt{|}" },
      { label: "xⁿ", insert: "^{|}" },
      { label: "xₙ", insert: "_{|}" },
    ],
  },
  {
    title: "Analyse",
    items: [
      { label: "Σ", insert: "\\sum_{k=1}^{n} |" },
      { label: "∫", insert: "\\int_{a}^{b} | \\, dx" },
      { label: "lim", insert: "\\lim_{x \\to +\\infty} |" },
      { label: "∞", insert: "\\infty" },
    ],
  },
  {
    title: "Symboles",
    items: [
      { label: "≤", insert: "\\leq " },
      { label: "≥", insert: "\\geq " },
      { label: "≠", insert: "\\neq " },
      { label: "≡ [n]", insert: "\\equiv | \\pmod{n}" },
      { label: "∈", insert: "\\in " },
      { label: "ℝ", insert: "\\mathbb{R}" },
      { label: "ℕ", insert: "\\mathbb{N}" },
      { label: "ℤ", insert: "\\mathbb{Z}" },
      { label: "π", insert: "\\pi " },
      { label: "→", insert: "\\Rightarrow " },
    ],
  },
  {
    title: "Matrices",
    items: [
      { label: "Matrice 2×2", insert: "\\begin{pmatrix} | & \\\\ & \\end{pmatrix}" },
      { label: "Système", insert: "\\begin{cases} | \\\\ \\end{cases}" },
    ],
  },
  {
    title: "Exercice",
    items: [
      { label: "Indice", insert: "\nIndice 1 : |" },
      { label: "Solution", insert: "\n—— SOLUTION ——\n|" },
      { label: "Tutoriel", insert: "\nTutoriel : |" },
    ],
  },
]

/** Insère `snippet` à la sélection ; le texte sélectionné remplace le marqueur `|` s'il y en a un. */
export const applySnippet = (
  text: string,
  start: number,
  end: number,
  snippet: string
): { text: string; cursor: number } => {
  const selected = text.slice(start, end)
  const marker = snippet.indexOf("|")
  const body = marker === -1 ? snippet : snippet.replace("|", selected)
  const cursor =
    marker === -1
      ? start + body.length
      : selected
        ? start + body.length
        : start + marker
  return { text: text.slice(0, start) + body + text.slice(end), cursor }
}

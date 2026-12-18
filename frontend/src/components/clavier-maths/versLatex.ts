/**
 * Convertit l'écriture « en ligne » d'un élève en LaTeX, pour l'afficher avec KaTeX.
 *
 *   3/4            → fraction trois quarts
 *   2√3/3          → (2 racine de 3) sur 3
 *   (x+1)/(x-1)    → les parenthèses autour du numérateur et du dénominateur disparaissent
 *   x^2, x², e^(iπ) → puissances
 *   ∛(8), π, e, ∞  → racine cubique, constantes
 *   3^6 ≡ 1 [7] donc … → congruences, et les mots restent du texte droit
 *
 * La conversion ne lève jamais d'erreur : ce qui n'est pas compris est affiché tel quel.
 * Seul ce convertisseur produit du LaTeX (on n'enregistre que l'écriture de l'élève),
 * donc aucune commande LaTeX arbitraire ne peut être injectée.
 */

/** Case vide d'un modèle (fraction, racine…), que l'élève remplace en tapant. */
export const CASE = "□"

type Jeton =
  | { t: "nombre"; v: string }
  | { t: "variable"; latex: string }
  | { t: "texte"; v: string }
  | { t: "constante"; latex: string }
  | { t: "fonction"; nom: string }
  | { t: "op"; latex: string }
  | { t: "mul"; latex: string }
  | { t: "frac" }
  | { t: "puiss" }
  | { t: "exposant"; v: string }
  | { t: "racine"; n: 2 | 3 }
  | { t: "ouvre"; v: "(" | "[" }
  | { t: "ferme"; v: ")" | "]" }

const OPERATEURS: Record<string, string> = {
  "+": "+",
  "-": "-",
  "−": "-",
  "±": "\\pm",
  "=": "=",
  "≠": "\\neq",
  "≤": "\\leq",
  "≥": "\\geq",
  "<": "<",
  ">": ">",
  "≈": "\\approx",
  "≡": "\\equiv",
  "≢": "\\not\\equiv",
  "∣": "\\mid",
  "|": "\\mid",
  "∤": "\\nmid",
  "⇒": "\\Rightarrow",
  "⇔": "\\Leftrightarrow",
  "→": "\\to",
  "∈": "\\in",
  "∉": "\\notin",
  "⊂": "\\subset",
  ",": ",\\,",
  ";": ";\\,",
}

const MULTIPLICATIONS: Record<string, string> = {
  "×": "\\times",
  "*": "\\times",
  "÷": "\\div",
  "·": "\\cdot",
}

const CONSTANTES: Record<string, string> = {
  "π": "\\pi",
  "∞": "\\infty",
  "∅": "\\emptyset",
  "ℕ": "\\mathbb{N}",
  "ℤ": "\\mathbb{Z}",
  "ℚ": "\\mathbb{Q}",
  "ℝ": "\\mathbb{R}",
  "□": "\\square",
  "%": "\\%",
  "!": "!",
  "'": "'",
  "α": "\\alpha",
  "β": "\\beta",
  "θ": "\\theta",
  "λ": "\\lambda",
  "Δ": "\\Delta",
  "∀": "\\forall",
  "∃": "\\exists",
}

const EXPOSANTS: Record<string, string> = {
  "⁰": "0",
  "¹": "1",
  "²": "2",
  "³": "3",
  "⁴": "4",
  "⁵": "5",
  "⁶": "6",
  "⁷": "7",
  "⁸": "8",
  "⁹": "9",
  "ⁿ": "n",
  "⁻": "-",
  "⁺": "+",
}

/** Mots compris comme des fonctions (suivies d'un argument). */
const FONCTIONS: Record<string, string> = {
  sin: "\\sin",
  cos: "\\cos",
  tan: "\\tan",
  ln: "\\ln",
  log: "\\log",
  exp: "\\exp",
  pgcd: "\\operatorname{PGCD}",
  ppcm: "\\operatorname{PPCM}",
  abs: "abs",
}

/** Petits mots français : affichés en texte droit et non comme un produit de variables. */
const MOTS_COURTS = new Set(
  "et ou si or le la les un une de des du est car que qui par sur on en au aux ne pas ni il ils ce ça mais soit d l n s".split(
    " "
  )
)

const echapperTexte = (s: string) =>
  s.replace(/[\\{}$&#^_%~]/g, (c) =>
    c === "\\"
      ? "\\textbackslash{}"
      : c === "^"
        ? "\\textasciicircum{}"
        : c === "~"
          ? "\\textasciitilde{}"
          : `\\${c}`
  )

function decouper(source: string): Jeton[] {
  const jetons: Jeton[] = []
  const s = source.normalize("NFC")
  let i = 0
  while (i < s.length) {
    const c = s[i]

    if (/\s/.test(c)) {
      i++
      continue
    }

    const nombre = /^\d+(?:[.,]\d+)?/.exec(s.slice(i))
    if (nombre) {
      jetons.push({ t: "nombre", v: nombre[0] })
      i += nombre[0].length
      continue
    }

    // Lettres latines (accents compris) ; π, ℕ… sont traités comme des constantes plus bas
    const mot = /^[A-Za-zÀ-ÖØ-öø-ÿŒœ]+/.exec(s.slice(i))
    if (mot) {
      const brut = mot[0]
      const bas = brut.toLowerCase()
      const avant = i > 0 && /\s/.test(s[i - 1])
      const apres = /\s/.test(s[i + brut.length] ?? "")
      i += brut.length
      if (bas === "mod") jetons.push({ t: "op", latex: "\\bmod" })
      else if (bas === "pi") jetons.push({ t: "constante", latex: "\\pi" })
      else if (bas === "sqrt" || bas === "racine") jetons.push({ t: "racine", n: 2 })
      else if (bas in FONCTIONS) jetons.push({ t: "fonction", nom: bas })
      else if (/^[a-zA-Z]{1,3}$/.test(brut) && !(brut.length > 1 && MOTS_COURTS.has(bas)))
        // a, x, n, ab, xyz : des variables (en italique)
        for (const lettre of brut) jetons.push({ t: "variable", latex: lettre })
      else jetons.push({ t: "texte", v: `${avant ? " " : ""}${brut}${apres ? " " : ""}` })
      continue
    }

    if (c in EXPOSANTS) {
      let v = ""
      while (i < s.length && s[i] in EXPOSANTS) v += EXPOSANTS[s[i++]]
      jetons.push({ t: "exposant", v })
      continue
    }

    i++
    if (c === "/") jetons.push({ t: "frac" })
    else if (c === "^") jetons.push({ t: "puiss" })
    else if (c === "√") jetons.push({ t: "racine", n: 2 })
    else if (c === "∛") jetons.push({ t: "racine", n: 3 })
    else if (c === "(" || c === "[") jetons.push({ t: "ouvre", v: c })
    else if (c === ")" || c === "]") jetons.push({ t: "ferme", v: c })
    else if (c in OPERATEURS) jetons.push({ t: "op", latex: OPERATEURS[c] })
    else if (c in MULTIPLICATIONS) jetons.push({ t: "mul", latex: MULTIPLICATIONS[c] })
    else if (c in CONSTANTES) jetons.push({ t: "constante", latex: CONSTANTES[c] })
    else jetons.push({ t: "texte", v: c })
  }
  // Mots qui se suivent : un seul bloc de texte, avec des espaces simples
  const fusionnes: Jeton[] = []
  for (const j of jetons) {
    const dernier = fusionnes[fusionnes.length - 1]
    if (j.t === "texte" && dernier?.t === "texte") dernier.v = (dernier.v + j.v).replace(/ {2,}/g, " ")
    else fusionnes.push(j.t === "texte" ? { ...j } : j)
  }
  return fusionnes
}

/** Un morceau converti. `interieur` : sans les parenthèses, pour une fraction, une racine ou un exposant. */
type Morceau = { latex: string; interieur: string; nombre?: boolean }

const morceau = (latex: string, interieur = latex): Morceau => ({ latex, interieur })
const CASE_VIDE = morceau("\\square")

class Analyseur {
  private i = 0
  constructor(private readonly j: Jeton[]) {}

  private voir() {
    return this.j[this.i]
  }

  /** Suite de termes séparés par +, =, ≡, ×… jusqu'au fermant attendu. */
  sequence(fin?: ")" | "]"): string {
    const parties: string[] = []
    while (this.i < this.j.length) {
      const x = this.voir()
      if (x.t === "ferme") {
        if (x.v === fin) break
        this.i++
        parties.push(x.v === "]" ? "]" : ")") // fermant en trop : affiché tel quel
      } else if (x.t === "op" || x.t === "mul") {
        this.i++
        parties.push(x.latex)
      } else if (x.t === "puiss") {
        this.i++
        parties.push("\\hat{}")
      } else {
        parties.push(this.quotient().latex)
      }
    }
    return parties.join(" ")
  }

  /** a/b/c… : chaque « / » fait une fraction (numérateur et dénominateur sans parenthèses). */
  private quotient(): Morceau {
    let numerateur = this.produit()
    while (this.voir()?.t === "frac") {
      this.i++
      const denominateur = this.produit()
      const latex = `\\frac{${numerateur.interieur}}{${denominateur.interieur}}`
      numerateur = morceau(latex)
    }
    return numerateur
  }

  private debutDeFacteur(x: Jeton | undefined) {
    return (
      x !== undefined &&
      (x.t === "nombre" ||
        x.t === "variable" ||
        x.t === "texte" ||
        x.t === "constante" ||
        x.t === "fonction" ||
        x.t === "racine" ||
        x.t === "ouvre")
    )
  }

  /** 2√3, 3x, 2(x+1) : facteurs écrits côte à côte. */
  private produit(): Morceau {
    const facteurs: Morceau[] = []
    while (this.debutDeFacteur(this.voir())) facteurs.push(this.puissance())
    if (facteurs.length === 0) return CASE_VIDE
    if (facteurs.length === 1) return facteurs[0]
    const latex = facteurs
      .map((f, k) => (k > 0 && f.nombre && facteurs[k - 1].nombre ? `\\,${f.latex}` : f.latex))
      .join(" ")
    return morceau(latex)
  }

  private puissance(): Morceau {
    let base = this.primaire()
    for (;;) {
      const x = this.voir()
      if (x?.t === "puiss") {
        this.i++
        const exposant = this.debutDeFacteur(this.voir()) ? this.primaire() : CASE_VIDE
        base = morceau(`{${base.latex}}^{${exposant.interieur}}`)
      } else if (x?.t === "exposant") {
        this.i++
        base = morceau(`{${base.latex}}^{${x.v}}`)
      } else {
        return base
      }
    }
  }

  private groupe(ouvrant: "(" | "["): Morceau {
    const fin = ouvrant === "(" ? ")" : "]"
    const interieur = this.sequence(fin)
    const ferme = this.voir()?.t === "ferme"
    if (ferme) this.i++
    const gauche = ouvrant === "(" ? "(" : "["
    const droite = ouvrant === "(" ? ")" : "]"
    // Pendant la saisie, la parenthèse n'est pas encore fermée : on l'affiche simplement
    const latex = ferme ? `\\left${gauche}${interieur}\\right${droite}` : `${gauche}${interieur}`
    return { latex, interieur: interieur || "\\square" }
  }

  private primaire(): Morceau {
    const x = this.j[this.i++]
    switch (x.t) {
      case "nombre":
        return { ...morceau(x.v.replace(",", "{,}")), nombre: true }
      case "variable":
      case "constante":
        return morceau(x.latex)
      case "texte":
        return morceau(`\\text{${echapperTexte(x.v)}}`)
      case "racine": {
        const argument = this.debutDeFacteur(this.voir()) ? this.primaire() : CASE_VIDE
        const indice = x.n === 3 ? "[3]" : ""
        return morceau(`\\sqrt${indice}{${argument.interieur}}`)
      }
      case "fonction": {
        if (this.voir()?.t === "ouvre" && (this.voir() as { v: string }).v === "(") {
          this.i++
          const g = this.groupe("(")
          if (x.nom === "abs") return morceau(`\\left|${g.interieur}\\right|`)
          return morceau(`${FONCTIONS[x.nom]}\\left(${g.interieur}\\right)`)
        }
        if (x.nom === "abs") return morceau("\\text{abs}")
        const argument = this.debutDeFacteur(this.voir()) ? this.puissance() : morceau("")
        return morceau(`${FONCTIONS[x.nom]} ${argument.latex}`)
      }
      case "ouvre":
        return this.groupe(x.v)
      default:
        // Ne devrait pas arriver (filtré par debutDeFacteur) : on affiche quand même quelque chose
        return CASE_VIDE
    }
  }
}

export function versLatex(source: string): string {
  if (!source.trim()) return ""
  return new Analyseur(decouper(source)).sequence()
}

/* ------------------------------------------------------------------ */
/* Sens inverse : un énoncé écrit en LaTeX ($…$) → écriture en ligne   */
/* (pour « Copier l'énoncé dans le brouillon »)                        */
/* ------------------------------------------------------------------ */

const COMMANDES: Record<string, string> = {
  cdot: "·",
  times: "×",
  div: "÷",
  equiv: "≡",
  mid: "∣",
  nmid: "∤",
  le: "≤",
  leq: "≤",
  leqslant: "≤",
  ge: "≥",
  geq: "≥",
  geqslant: "≥",
  ne: "≠",
  neq: "≠",
  pi: "π",
  infty: "∞",
  in: "∈",
  notin: "∉",
  subset: "⊂",
  emptyset: "∅",
  varnothing: "∅",
  Rightarrow: "⇒",
  implies: "⇒",
  Leftrightarrow: "⇔",
  iff: "⇔",
  to: "→",
  approx: "≈",
  pm: "±",
  bmod: " mod ",
  mod: " mod ",
  ldots: "…",
  dots: "…",
  cdots: "…",
  alpha: "α",
  beta: "β",
  theta: "θ",
  lambda: "λ",
  Delta: "Δ",
  forall: "∀",
  exists: "∃",
  left: "",
  right: "",
}
const ENSEMBLES: Record<string, string> = { N: "ℕ", Z: "ℤ", Q: "ℚ", R: "ℝ" }

/** Lit un argument {…} (ou un seul caractère) à partir de s[i]. */
function argument(s: string, i: number): [string, number] {
  while (s[i] === " ") i++
  if (s[i] !== "{") return [s[i] ?? "", i + 1]
  let profondeur = 0
  for (let j = i; j < s.length; j++) {
    if (s[j] === "{") profondeur++
    else if (s[j] === "}" && --profondeur === 0) return [s.slice(i + 1, j), j + 1]
  }
  return [s.slice(i + 1), s.length]
}

const entourer = (x: string) => (/^[\w.,π]+$/u.test(x) ? x : `(${x})`)

function mathsVersEcriture(s: string): string {
  let r = ""
  let i = 0
  while (i < s.length) {
    const c = s[i]
    if (c === "\\") {
      const nom = /^[A-Za-z]+/.exec(s.slice(i + 1))?.[0]
      if (!nom) {
        // \, \; \! \{ \} \\ …
        const suivant = s[i + 1] ?? ""
        r += suivant === "{" ? "(" : suivant === "}" ? ")" : " "
        i += 2
        continue
      }
      i += 1 + nom.length
      if (nom === "frac" || nom === "dfrac" || nom === "tfrac") {
        const [a, j] = argument(s, i)
        const [b, k] = argument(s, j)
        r += `${entourer(mathsVersEcriture(a))}/${entourer(mathsVersEcriture(b))}`
        i = k
      } else if (nom === "sqrt") {
        let indice = ""
        if (s[i] === "[") {
          const fin = s.indexOf("]", i)
          indice = s.slice(i + 1, fin)
          i = fin + 1
        }
        const [a, j] = argument(s, i)
        r += `${indice.trim() === "3" ? "∛" : "√"}(${mathsVersEcriture(a)})`
        i = j
      } else if (nom === "pmod") {
        const [a, j] = argument(s, i)
        r += ` [${mathsVersEcriture(a)}]`
        i = j
      } else if (nom === "mathbb") {
        const [a, j] = argument(s, i)
        r += ENSEMBLES[a] ?? a
        i = j
      } else if (nom === "text" || nom === "mathrm" || nom === "textrm" || nom === "operatorname" || nom === "mathbf") {
        const [a, j] = argument(s, i)
        r += a
        i = j
      } else if (nom === "not" && /^\s*\\equiv/.test(s.slice(i))) {
        r += "≢"
        i = s.indexOf("equiv", i) + 5
      } else if (nom in COMMANDES) {
        r += COMMANDES[nom]
      } else if (nom === "quad" || nom === "qquad") {
        r += " "
      } else {
        r += nom
      }
    } else if (c === "^" || c === "_") {
      const [a, j] = argument(s, i + 1)
      const contenu = mathsVersEcriture(a)
      r += c === "^" ? `^${entourer(contenu)}` : contenu
      i = j
    } else if (c === "{" || c === "}") {
      i++
    } else {
      r += c
      i++
    }
  }
  return r
}

/** « Montrer que $7 \mid 3^{2n+1} + 2^{n+2}$ » → « Montrer que 7 ∣ 3^(2n+1) + 2^(n+2) ». */
export function latexVersEcriture(texte: string): string {
  return texte
    .split(/(\$\$[^$]*\$\$|\$[^$]*\$)/)
    .map((morceau) => (morceau.startsWith("$") ? mathsVersEcriture(morceau.replace(/^\$+|\$+$/g, "")) : morceau))
    .join("")
    .replace(/[ \t]+/g, " ")
    .trim()
}

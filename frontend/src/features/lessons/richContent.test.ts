import { describe, expect, it } from "vitest"
import { headingOf, parseLesson, splitMath } from "./richContent"

describe("splitMath", () => {
  it("laisse un texte sans formule intact", () => {
    expect(splitMath("Bonjour 2 + 2 = 4")).toEqual([{ kind: "text", value: "Bonjour 2 + 2 = 4" }])
  })

  it("reconnaît une formule en ligne", () => {
    expect(splitMath("Soit $a \\equiv b$ et c")).toEqual([
      { kind: "text", value: "Soit " },
      { kind: "inline", value: "a \\equiv b" },
      { kind: "text", value: " et c" },
    ])
  })

  it("reconnaît une formule en bloc", () => {
    expect(splitMath("avant $$x^2 + 1$$ après")).toEqual([
      { kind: "text", value: "avant " },
      { kind: "display", value: "x^2 + 1" },
      { kind: "text", value: " après" },
    ])
  })

  it("ne confond pas des prix avec des formules", () => {
    expect(splitMath("Ça coûte $5 et là $6")).toEqual([{ kind: "text", value: "Ça coûte $5 et là $6" }])
  })

  it("gère plusieurs formules", () => {
    const kinds = splitMath("$a$ puis $b$").map((s) => s.kind)
    expect(kinds).toEqual(["inline", "text", "inline"])
  })
})

describe("parseLesson", () => {
  const exercise = [
    "EXERCICE 1 · Niveau facile",
    "Énoncé : calculer 2 + 2.",
    "Indice 1 : pensez à l'addition.",
    "Indice 2 : 2 + 2 = ?",
    "—— SOLUTION ——",
    "2 + 2 = 4.",
    "",
    "EXERCICE 2 · Niveau moyen",
    "Énoncé : calculer 3 × 3.",
    "—— SOLUTION ——",
    "3 × 3 = 9.",
  ].join("\n")

  it("sépare texte, indices et solution", () => {
    const blocks = parseLesson(exercise)
    expect(blocks.map((b) => b.type)).toEqual(["heading", "text", "hints", "solution", "heading", "text", "solution"])
  })

  it("regroupe les indices consécutifs, dans l'ordre", () => {
    const hints = parseLesson(exercise).find((b) => b.type === "hints")
    expect(hints).toEqual({ type: "hints", hints: ["pensez à l'addition.", "2 + 2 = ?"] })
  })

  it("arrête la solution au prochain exercice", () => {
    const blocks = parseLesson(exercise)
    expect(blocks[3]).toEqual({ type: "solution", text: "2 + 2 = 4." })
    expect(blocks[4]).toEqual({
      type: "heading",
      heading: { kind: "exercise", title: "EXERCICE 2", detail: "Niveau moyen" },
    })
    expect(blocks[5]).toEqual({ type: "text", text: "Énoncé : calculer 3 × 3." })
    expect(blocks[6]).toEqual({ type: "solution", text: "3 × 3 = 9." })
  })

  it("sépare les rubriques d'un cours sans indice ni solution", () => {
    expect(parseLesson("DÉFINITION\nUn texte.\n\nEXEMPLE\nAutre texte.")).toEqual([
      { type: "heading", heading: { kind: "definition", title: "DÉFINITION", detail: "" } },
      { type: "text", text: "Un texte." },
      { type: "heading", heading: { kind: "example", title: "EXEMPLE", detail: "" } },
      { type: "text", text: "Autre texte." },
    ])
  })

  it("arrête aussi la solution à une rubrique de cours", () => {
    const blocks = parseLesson("EXEMPLE 1 : un calcul\n—— SOLUTION ——\n2 + 2 = 4.\n\nÀ RETENIR\nOn additionne.")
    expect(blocks.map((b) => b.type)).toEqual(["heading", "solution", "heading", "text"])
    expect(blocks[1]).toEqual({ type: "solution", text: "2 + 2 = 4." })
  })

  it("accepte les défis : la solution s'arrête au défi suivant", () => {
    const blocks = parseLesson("DÉFI BRONZE\nÉnoncé.\n—— SOLUTION ——\nRéponse.\n\nDÉFI ARGENT\nAutre.")
    expect(blocks.map((b) => b.type)).toEqual(["heading", "text", "solution", "heading", "text"])
  })

  it("reconnaît une solution sans la marque (essayez d'abord)", () => {
    const blocks = parseLesson("Énoncé\n—— SOLUTION (essayez d'abord) ——\nRéponse")
    expect(blocks.map((b) => b.type)).toEqual(["text", "solution"])
  })
})

describe("parseLesson : lien vers le stepper", () => {
  const exercise = [
    "EXERCICE 1 · Niveau facile",
    "Énoncé : 13²⁰²⁵ mod 5.",
    "Indice 1 : 13 ≡ 3 [5].",
    "Tutoriel : congruence/periodicite",
    "—— SOLUTION ——",
    "3⁴ ≡ 1 [5].",
  ].join("\n")

  it("place le bouton entre les indices et la solution", () => {
    const blocks = parseLesson(exercise)
    expect(blocks.map((b) => b.type)).toEqual(["heading", "text", "hints", "tutorial", "solution"])
    expect(blocks[3]).toEqual({ type: "tutorial", path: "congruence/periodicite" })
  })

  it("sort la ligne de la solution si elle y a été écrite", () => {
    const inside = exercise.replace("Tutoriel : congruence/periodicite\n—— SOLUTION ——", "—— SOLUTION ——\nTutoriel : pgcd/bezout")
    const blocks = parseLesson(inside)
    expect(blocks.map((b) => b.type)).toEqual(["heading", "text", "hints", "tutorial", "solution"])
    expect(blocks.at(-1)).toEqual({ type: "solution", text: "3⁴ ≡ 1 [5]." })
  })

  it("ne touche pas les leçons sans ligne « Tutoriel »", () => {
    expect(parseLesson("Énoncé.\n—— SOLUTION ——\nOK").map((b) => b.type)).toEqual(["text", "solution"])
  })
})

describe("headingOf : en-têtes des leçons", () => {
  it.each([
    ["DÉFINITION", "definition", "DÉFINITION", ""],
    ["PROPRIÉTÉS (a, b entiers non nuls)", "theorem", "PROPRIÉTÉS", "(a, b entiers non nuls)"],
    ["3. PETIT THÉORÈME DE FERMAT", "theorem", "3. PETIT THÉORÈME DE FERMAT", ""],
    ["À RETENIR", "retain", "À RETENIR", ""],
    ["ERREURS FRÉQUENTES", "warning", "ERREURS FRÉQUENTES", ""],
    ["DÉMONSTRATION DE LA PROPRIÉTÉ 4", "proof", "DÉMONSTRATION DE LA PROPRIÉTÉ 4", ""],
    ["EXERCICE 2 · Niveau moyen", "exercise", "EXERCICE 2", "Niveau moyen"],
    ["EXEMPLE 1 : résoudre 3x + 5y = 1", "example", "EXEMPLE 1", "résoudre 3x + 5y = 1"],
    ["DÉFI OR", "challenge", "DÉFI OR", ""],
    ["CONJUGUÉ ET MODULE", "subtitle", "CONJUGUÉ ET MODULE", ""],
    ["Exemples", "subtitle", "Exemples", ""],
  ])("%s", (line, kind, title, detail) => {
    expect(headingOf(line)).toEqual({ kind, title, detail })
  })

  it.each([
    "PGCD(84, 126) = 42",
    "PPCM = (12 × 18) ÷ 6 = 36.",
    "15 = 2 × 7 + 1",
    "Si a ≡ b [n] et c ≡ d [n], alors :",
    "Énoncé : calculer 2 + 2.",
    "• PGCD : le plus grand diviseur commun",
    "—— SOLUTION ——",
    "N.B.",
    "2024",
  ])("ignore « %s »", (line) => {
    expect(headingOf(line)).toBeNull()
  })
})

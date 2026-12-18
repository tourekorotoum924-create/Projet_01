import katex from "katex"
import { describe, expect, it } from "vitest"
import { latexVersEcriture, versLatex } from "./versLatex"

const rendu = (s: string) => katex.renderToString(versLatex(s), { throwOnError: true, strict: "ignore" })

describe("versLatex", () => {
  it("écrit les fractions", () => {
    expect(versLatex("3/4")).toBe("\\frac{3}{4}")
    expect(versLatex("(x+1)/(x-1)")).toBe("\\frac{x + 1}{x - 1}")
    expect(versLatex("1/2 + √3/2")).toBe("\\frac{1}{2} + \\frac{\\sqrt{3}}{2}")
    expect(versLatex("2√3/3")).toBe("\\frac{2 \\sqrt{3}}{3}")
    expect(versLatex("3/4/5")).toBe("\\frac{\\frac{3}{4}}{5}")
  })

  it("écrit les racines, π, e et les puissances", () => {
    expect(versLatex("√2")).toBe("\\sqrt{2}")
    expect(versLatex("√(x+1)")).toBe("\\sqrt{x + 1}")
    expect(versLatex("∛(8)")).toBe("\\sqrt[3]{8}")
    expect(versLatex("2π")).toBe("2 \\pi")
    expect(versLatex("e^(iπ)")).toBe("{e}^{i \\pi}")
    expect(versLatex("x²")).toBe("{x}^{2}")
    expect(versLatex("3^(2n+1)")).toBe("{3}^{2 n + 1}")
    expect(versLatex("2^-1")).toBe("{2}^{\\square} - 1")
  })

  it("écrit les congruences et garde les mots en texte", () => {
    expect(versLatex("3^6 ≡ 1 [7]")).toBe("{3}^{6} \\equiv 1 \\left[7\\right]")
    expect(versLatex("17 mod 5 = 2")).toBe("17 \\bmod 5 = 2")
    expect(versLatex("donc 7 ∣ 21")).toBe("\\text{donc } 7 \\mid 21")
    expect(versLatex("PGCD(12, 18) = 6")).toBe("\\operatorname{PGCD}\\left(12 ,\\, 18\\right) = 6")
    expect(versLatex("si n est pair")).toBe("\\text{si } n \\text{ est pair}")
    expect(versLatex("Reste de 3^10 dans la division par 7 ?")).toBe(
      "\\text{Reste de } {3}^{10} \\text{ dans la division par } 7 \\text{?}"
    )
  })

  it("garde la virgule décimale française", () => {
    expect(versLatex("2,5 × 4")).toBe("2{,}5 \\times 4")
  })

  it("montre une case vide pendant la saisie", () => {
    expect(versLatex("□/□")).toBe("\\frac{\\square}{\\square}")
    expect(versLatex("3/")).toBe("\\frac{3}{\\square}")
    expect(versLatex("√")).toBe("\\sqrt{\\square}")
    expect(versLatex("(1+")).toBe("(1 +")
  })

  it("n'exécute aucune commande LaTeX tapée par l'élève", () => {
    const latex = versLatex("\\href{javascript:alert(1)}{x}")
    expect(latex).not.toContain("\\href")
    const html = rendu("\\href{javascript:alert(1)}{x}")
    expect(html).not.toContain("<a ")
    expect(html).not.toContain("href=")
  })

  it("produit toujours du LaTeX que KaTeX sait afficher", () => {
    const essais = [
      "", "3/4", "((", "))", "/", "^", "^^", "√√√", "1/(2/(3/4))", "x^", "|x|", "abs(x-2)", "abs",
      "a ≡ b [n] ⇔ n ∣ a−b", "ℕ ℤ ℚ ℝ", "5! = 120", "50 %", "ln(e) = 1", "sin x", "{}$&#_~", "é à ç",
      "πr²", "x⁻¹", "θ + α", "@?:", "]", "2 3", "3,14159", "e^", "∛", "□", "1/2 [", "PGCD(a, b) ∣ a",
    ]
    for (const s of essais) expect(() => rendu(s), s).not.toThrow()
  })
})

describe("latexVersEcriture", () => {
  it("rend lisible un énoncé écrit en LaTeX", () => {
    expect(latexVersEcriture("$17 \\equiv ? \\pmod 5$")).toBe("17 ≡ ? [5]")
    expect(latexVersEcriture("Reste de $3^{10}$ dans la division par 7 ?")).toBe("Reste de 3^10 dans la division par 7 ?")
    expect(latexVersEcriture("Montrer que $7 \\mid 3^{2n+1} + 2^{n+2}$")).toBe("Montrer que 7 ∣ 3^(2n+1) + 2^(n+2)")
    expect(latexVersEcriture("$\\frac{1}{2} + \\frac{\\sqrt{3}}{2}$")).toBe("1/2 + (√(3))/2")
    expect(latexVersEcriture("$\\forall n \\in \\mathbb{N}$, $\\sqrt[3]{8} = 2$")).toBe("∀ n ∈ ℕ, ∛(8) = 2")
    expect(latexVersEcriture("$a \\not\\equiv b$")).toBe("a ≢ b")
  })

  it("donne une écriture que le clavier sait réafficher", () => {
    const ecriture = latexVersEcriture("$\\frac{x+1}{x-1} \\leq \\sqrt{2}$")
    expect(versLatex(ecriture)).toBe("\\frac{x + 1}{x - 1} \\leq \\sqrt{2}")
  })
})

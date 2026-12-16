import { describe, expect, it } from "vitest"
import { applySnippet, SNIPPET_GROUPS } from "./latexTools"

describe("applySnippet", () => {
  it("place le curseur au marqueur", () => {
    const r = applySnippet("ab", 1, 1, "\\frac{|}{}")
    expect(r.text).toBe("a\\frac{}{}b")
    expect(r.cursor).toBe(1 + "\\frac{".length)
  })
  it("entoure la sélection", () => {
    const r = applySnippet("x+1", 0, 3, "\\sqrt{|}")
    expect(r.text).toBe("\\sqrt{x+1}")
    expect(r.cursor).toBe(r.text.length)
  })
  it("sans marqueur : curseur après l'insertion", () => {
    expect(applySnippet("", 0, 0, "\\pi ")).toEqual({ text: "\\pi ", cursor: 4 })
  })
  it("chaque bouton a un libellé et un texte", () => {
    for (const g of SNIPPET_GROUPS) for (const s of g.items) expect(s.label && s.insert).toBeTruthy()
  })
})

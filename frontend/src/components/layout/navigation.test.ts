import { describe, expect, it } from "vitest"
import { sectionsDeNavigation } from "./navigation"

const liens = (droits: Parameters<typeof sectionsDeNavigation>[0]) =>
  sectionsDeNavigation(droits).flatMap((s) => s.items.map((i) => i.to))

describe("bandeau latéral", () => {
  it("visiteur : accueil, cours et pages du site seulement", () => {
    expect(liens({ isAuthenticated: false, isInstructor: false, isAdmin: false })).toEqual([
      "/",
      "/courses",
      "/blog",
      "/about",
      "/tarifs",
      "/contact",
    ])
  })

  it("élève : ses espaces d'apprentissage et son compte, sans espace formateur", () => {
    const l = liens({ isAuthenticated: true, isInstructor: false, isAdmin: false })
    for (const to of ["/my-learning", "/tutoriels", "/sujets-bac", "/retravailler", "/parents", "/progress", "/certificates", "/payments", "/security"]) {
      expect(l).toContain(to)
    }
    expect(l).not.toContain("/studio")
    expect(l).toContain("/classes")
    expect(l).not.toContain("/enseigner/classes")
    expect(l.some((to) => to.startsWith("/admin"))).toBe(false)
  })

  it("administrateur : tout, y compris l'administration", () => {
    const l = liens({ isAuthenticated: true, isInstructor: true, isAdmin: true })
    expect(l).toContain("/studio")
    expect(l).toContain("/enseigner/classes")
    expect(l).not.toContain("/classes")
    expect(l).toEqual(expect.arrayContaining(["/admin/users", "/admin/payments", "/admin/site"]))
  })

  it("direction d'école : « Mon école » en plus de l'espace formateur", () => {
    expect(liens({ isAuthenticated: true, isInstructor: true, isAdmin: false, isDirector: true })).toContain("/ecole")
    expect(liens({ isAuthenticated: true, isInstructor: true, isAdmin: false })).not.toContain("/ecole")
  })

  it("chaque onglet est unique", () => {
    const l = liens({ isAuthenticated: true, isInstructor: true, isAdmin: true })
    expect(new Set(l).size).toBe(l.length)
  })
})

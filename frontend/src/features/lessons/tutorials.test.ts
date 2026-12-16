import { describe, expect, it } from "vitest"
import { GUIDE_CONTENT } from "../tutorials/Guided/content"
import { GUIDED_PATHS } from "../tutorials/catalog"
import { TUTORIAL_PAGES } from "../tutorials/routes"
import { TUTORIALS, tutorialLabel, tutorialUrl } from "./tutorials"

describe("lien vers le stepper", () => {
  it("donne l'adresse interne d'un stepper connu", () => {
    expect(tutorialUrl("pgcd/bezout")).toBe("/tutoriels/pgcd/bezout")
    expect(tutorialUrl("congruence/periodicite")).toBe("/tutoriels/congruence/periodicite")
  })

  it("n'affiche rien pour un chemin inconnu ou dangereux", () => {
    for (const path of ["inconnu/x", "https://pirate.com", "../../admin", "constructor", "toString"]) {
      expect(tutorialUrl(path)).toBeNull()
    }
  })

  it("chaque stepper du catalogue a sa page, et réciproquement", () => {
    expect(Object.keys(TUTORIAL_PAGES).sort()).toEqual(Object.keys(TUTORIALS).sort())
    for (const path of Object.keys(TUTORIALS)) expect(tutorialLabel(path)).not.toBe(path)
  })

  it("ouvre directement un exercice d'un chapitre guidé", () => {
    expect(tutorialUrl("algebre/second-degre?ex=bronze")).toBe("/tutoriels/algebre/second-degre?ex=bronze")
    expect(tutorialLabel("algebre/second-degre?ex=bronze")).toBe("Polynômes et équations du second degré")
    // paramètre inattendu : on garde le lien vers le chapitre, sans le paramètre
    expect(tutorialUrl("algebre/second-degre?ex=<script>")).toBe("/tutoriels/algebre/second-degre")
    expect(tutorialUrl("inconnu/x?ex=ex1")).toBeNull()
  })

  it("chaque chapitre guidé du catalogue a ses exercices, et réciproquement", () => {
    expect(GUIDE_CONTENT.map((g) => g.path).sort()).toEqual([...GUIDED_PATHS].sort())
  })
})

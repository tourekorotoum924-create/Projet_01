import { describe, expect, it } from "vitest"
import { getErrorMessage } from "./errors"

describe("getErrorMessage", () => {
  it("renvoie vide quand il n'y a pas d'erreur", () => {
    expect(getErrorMessage(undefined)).toBe("")
  })

  it("lit detail quand c'est une chaîne", () => {
    expect(getErrorMessage({ status: 400, data: { detail: "Code de classe invalide" } })).toBe(
      "Code de classe invalide"
    )
  })

  it("traduit les messages anglais du serveur", () => {
    expect(getErrorMessage({ status: 401, data: { detail: "Invalid credentials" } })).toBe(
      "Identifiant ou mot de passe incorrect."
    )
    expect(getErrorMessage({ status: 404, data: { detail: "Course not found" } })).toMatch(/introuvable/)
    expect(getErrorMessage({ status: 409, data: { detail: "email already exists" } })).toBe(
      "Adresse e-mail déjà utilisée par un autre compte."
    )
  })

  it("traduit la validation des formulaires", () => {
    const error = {
      status: 422,
      data: { detail: [{ loc: ["body", "password"], msg: "String should have at least 8 characters" }] },
    }
    expect(getErrorMessage(error)).toBe("Au moins 8 caractères.")
  })

  it("explique une coupure de réseau", () => {
    expect(getErrorMessage({ status: "FETCH_ERROR", error: "TypeError: Failed to fetch" })).toMatch(
      /connexion internet/
    )
  })

  it("assemble les messages d'une erreur de validation 422", () => {
    const error = {
      status: 422,
      data: {
        detail: [
          { loc: ["body", "password"], msg: "trop court" },
          { loc: ["body", "email"], msg: "invalide" },
        ],
      },
    }
    expect(getErrorMessage(error)).toBe("trop court, invalide")
  })

  it("traduit les messages liés au téléphone et retire « Value error, »", () => {
    expect(getErrorMessage({ status: 409, data: { detail: "Phone already exists" } })).toBe(
      "Ce numéro est déjà utilisé par un autre compte."
    )
    const error = {
      status: 422,
      data: { detail: [{ loc: ["body", "phone"], msg: "Value error, Numéro de téléphone invalide" }] },
    }
    expect(getErrorMessage(error)).toBe("Numéro de téléphone invalide")
  })

  it("retombe sur le code HTTP", () => {
    expect(getErrorMessage({ status: 500, data: undefined })).toBe("Erreur 500")
  })
})

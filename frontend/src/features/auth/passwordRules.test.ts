import { describe, expect, it } from "vitest"
import { getPasswordError } from "./passwordRules"

describe("getPasswordError", () => {
  it("accepte une phrase facile à taper sur un téléphone", () => {
    expect(getPasswordError("le chat dort")).toBeNull()
    expect(getPasswordError("Str0ng!Pass")).toBeNull()
  })

  it("demande 10 caractères", () => {
    expect(getPasswordError("abc")).toContain("10 caractères")
    expect(getPasswordError("Abcdefg1")).toContain("10 caractères")
  })

  it("refuse les mots de passe courants", () => {
    expect(getPasswordError("1234567890")).toContain("trop courant")
    expect(getPasswordError("AZERTYUIOP")).toContain("trop courant")
    expect(getPasswordError("aaaaaaaaaaaa")).toContain("trop courant")
  })
})

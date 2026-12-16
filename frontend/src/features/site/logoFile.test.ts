import { describe, expect, it } from "vitest"
import { logoFileError } from "./logoFile"

describe("logoFileError", () => {
  it("accepte un petit PNG", () => expect(logoFileError({ type: "image/png", size: 1000 })).toBeNull())
  it("refuse un type non image", () => expect(logoFileError({ type: "text/html", size: 10 })).toMatch(/Formats/))
  it("refuse un fichier trop lourd", () => expect(logoFileError({ type: "image/png", size: 400_000 })).toMatch(/lourd/))
})

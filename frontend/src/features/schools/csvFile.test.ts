import { describe, expect, it } from "vitest"
import { decodeCsv, formatLicenceDate } from "./csvFile"

describe("lecture des fichiers CSV", () => {
  it("lit l'UTF-8", () => {
    const bytes = new TextEncoder().encode("Prénom;Nom\nAïssata;Traoré\n")
    expect(decodeCsv(bytes.buffer as ArrayBuffer)).toBe("Prénom;Nom\nAïssata;Traoré\n")
  })

  it("relit en Windows-1252 un fichier enregistré par Excel", () => {
    // « Prénom;Traoré » en Windows-1252 : é = 0xE9
    const bytes = new Uint8Array([0x50, 0x72, 0xe9, 0x6e, 0x6f, 0x6d, 0x3b, 0x54, 0x72, 0x61, 0x6f, 0x72, 0xe9])
    expect(decodeCsv(bytes.buffer)).toBe("Prénom;Traoré")
  })

  it("affiche le dernier jour de la licence, quel que soit le fuseau du navigateur", () => {
    expect(formatLicenceDate("2027-07-31T23:59:59Z")).toBe("31 juillet 2027")
  })
})

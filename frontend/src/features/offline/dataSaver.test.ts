import { afterEach, describe, expect, it, vi } from "vitest"
import { readDataSaver, writeDataSaver } from "./dataSaver"

const store: Record<string, string> = {}
const stubEnv = (effectiveType?: string, saveData = false) => {
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => (k in store ? store[k] : null),
    setItem: (k: string, v: string) => void (store[k] = v),
  })
  vi.stubGlobal("navigator", { connection: { effectiveType, saveData } })
}

afterEach(() => {
  vi.unstubAllGlobals()
  for (const k of Object.keys(store)) delete store[k]
})

describe("dataSaver", () => {
  it("est désactivé par défaut sur bonne connexion", () => {
    stubEnv("4g")
    expect(readDataSaver()).toBe(false)
  })
  it("s'active automatiquement en 2G ou Save-Data", () => {
    stubEnv("2g")
    expect(readDataSaver()).toBe(true)
    stubEnv("4g", true)
    expect(readDataSaver()).toBe(true)
  })
  it("le choix explicite l'emporte", () => {
    stubEnv("2g")
    writeDataSaver(false)
    expect(readDataSaver()).toBe(false)
  })
})

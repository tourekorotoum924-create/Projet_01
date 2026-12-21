import { describe, expect, it } from "vitest"
import { formaterTelephone } from "./PhoneFields"

describe("formaterTelephone", () => {
  it("espace un numéro malien", () => {
    expect(formaterTelephone("+22376112233")).toBe("+223 76 11 22 33")
  })
  it("laisse les autres numéros tels quels", () => {
    expect(formaterTelephone("+33612345678")).toBe("+33612345678")
  })
})

import { normalizeText } from "./textUtils"

describe("normalizeText", () => {

  it("should remove accents", () => {
    const result = normalizeText("Crédito")
    expect(result).toBe("credito")
  })

  it("should convert text to lowercase", () => {
    const result = normalizeText("PRODUCTO")
    expect(result).toBe("producto")
  })

  it("should trim spaces", () => {
    const result = normalizeText("  Visa  ")
    expect(result).toBe("visa")
  })

})
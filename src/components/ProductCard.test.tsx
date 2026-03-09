import React from "react"
import { render } from "@testing-library/react-native"
import { ProductCard } from "./ProductCard"

const productMock = {
  id: "1",
  name: "Visa Gold",
  description: "Tarjeta premium",
  logo: "https://test.com/logo.png",
  date_release: "2023-01-01",
  date_revision: "2024-01-01"
}

describe("ProductCard", () => {

  it("should render product name", () => {
    const { getByText } = render(
      <ProductCard product={productMock} />
    )

    expect(getByText("Visa Gold")).toBeTruthy()
  })

  it("should render description", () => {
    const { getByText } = render(
      <ProductCard product={productMock} />
    )

    expect(getByText("Tarjeta premium")).toBeTruthy()
  })

})
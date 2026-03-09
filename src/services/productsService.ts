import { apiClient } from "../api/apiClient"
import { Product } from "../types/Product"

export const getProducts = async (): Promise<Product[]> => {
  const response = await apiClient.get("/bp/products")
  return response.data.data
}

export const createProduct = async (product: Product) => {
  const response = await apiClient.post("/bp/products", product)
  return response.data
}

export const updateProduct = async (product: Product) => {
  const response = await apiClient.put(
    `/bp/products/${product.id}`,
    product
  )
  return response.data
}

export const deleteProduct = async (id: string) => {
  const response = await apiClient.delete(`/bp/products/${id}`)
  return response.data
}
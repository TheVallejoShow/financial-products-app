import { apiClient } from "../api/apiClient"
import { Product } from "./Product"

export interface ProductsResponse {
  data: Product[]
}

const response = await apiClient.get<ProductsResponse>("/bp/products")
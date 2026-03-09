import { getProducts } from "./productsService"
import { apiClient } from "../api/apiClient"

jest.mock("../api/apiClient")

describe("getProducts", () => {

    it("should return products list", async () => {

        const mockResponse = {
            data: {
                data: [
                    { id: "1", name: "Visa Gold" }
                ]
            }
        }

        const mockedApi = apiClient as jest.Mocked<typeof apiClient>

        mockedApi.get.mockResolvedValue(mockResponse as any)

        const result = await getProducts()

        expect(result).toHaveLength(1)
        expect(result[0].name).toBe("Visa Gold")

    })

    it("should throw error if request fails", async () => {
        const mockedApi = apiClient as jest.Mocked<typeof apiClient>

        mockedApi.get.mockRejectedValue(new Error("API error"))

        await expect(getProducts()).rejects.toThrow("API error")

    })

})
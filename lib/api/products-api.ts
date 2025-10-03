import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export interface Product {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  tags: string[]
  brand?: string
  sku: string
  weight: number
  dimensions: {
    width: number
    height: number
    depth: number
  }
  warrantyInformation: string
  shippingInformation: string
  availabilityStatus: string
  reviews: Array<{
    rating: number
    comment: string
    date: string
    reviewerName: string
    reviewerEmail: string
  }>
  returnPolicy: string
  minimumOrderQuantity: number
  meta: {
    createdAt: string
    updatedAt: string
    barcode: string
    qrCode: string
  }
  images: string[]
  thumbnail: string
}

export interface ProductsResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://dummyjson.com/",
  }),
  endpoints: (builder) => ({
    getProducts: builder.query<ProductsResponse, { limit?: number; skip?: number; category?: string; search?: string }>(
      {
        query: ({ limit = 30, skip = 0, category, search }) => {
          let url = `products?limit=${limit}&skip=${skip}`
          if (category && category !== "all") {
            url = `products/category/${category}?limit=${limit}&skip=${skip}`
          }
          if (search) {
            url = `products/search?q=${search}&limit=${limit}&skip=${skip}`
          }
          return url
        },
      },
    ),
    getProduct: builder.query<Product, number>({
      query: (id) => `products/${id}`,
    }),
    getCategories: builder.query<string[], void>({
      query: () => "products/categories",
    }),
  }),
})

export const { useGetProductsQuery, useGetProductQuery, useGetCategoriesQuery } = productsApi

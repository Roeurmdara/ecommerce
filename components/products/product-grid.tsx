"use client"

import { useMemo } from "react"
import { Loader2 } from "lucide-react"
import { ProductCard } from "./product-card"
import { useGetProductsQuery } from "@/lib/api/products-api"
import { useAppSelector } from "@/lib/hooks"

export function ProductGrid() {
  const { category, search, priceRange, sortBy } = useAppSelector((state) => state.filters)

  const { data, isLoading, error } = useGetProductsQuery({
    limit: 100,
    category: category === "all" ? undefined : category,
    search: search || undefined,
  })

  const filteredAndSortedProducts = useMemo(() => {
    if (!data?.products) return []

    const filtered = data.products.filter((product) => {
      const price = product.price * (1 - product.discountPercentage / 100)
      return price >= priceRange[0] && price <= priceRange[1]
    })

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          const priceA = a.price * (1 - a.discountPercentage / 100)
          const priceB = b.price * (1 - b.discountPercentage / 100)
          return priceA - priceB
        case "price-desc":
          const priceA2 = a.price * (1 - a.discountPercentage / 100)
          const priceB2 = b.price * (1 - b.discountPercentage / 100)
          return priceB2 - priceA2
        case "rating":
          return b.rating - a.rating
        case "title":
        default:
          return a.title.localeCompare(b.title)
      }
    })

    return filtered
  }, [data?.products, priceRange, sortBy])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-lg">Loading products...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-destructive">Failed to load products. Please try again.</p>
      </div>
    )
  }

  if (filteredAndSortedProducts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-muted-foreground">No products found matching your criteria.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredAndSortedProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

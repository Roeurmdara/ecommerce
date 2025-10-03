"use client"

import { useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { ProductCard } from "@/components/products/product-card"
import { useGetProductsQuery } from "@/lib/api/products-api"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { setSearch } from "@/lib/features/filters/filters-slice"
import { Loader2 } from "lucide-react"

export function SearchResults() {
  const searchParams = useSearchParams()
  const dispatch = useAppDispatch()
  const { search } = useAppSelector((state) => state.filters)

  const query = searchParams.get("q") || ""

  useEffect(() => {
    if (query !== search) {
      dispatch(setSearch(query))
    }
  }, [query, search, dispatch])

  const { data, isLoading, error } = useGetProductsQuery({
    search: query || undefined,
    limit: 100,
  })

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-lg">Searching products...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-destructive">Failed to search products. Please try again.</p>
      </div>
    )
  }

  if (!data?.products.length) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-2">No results found</h2>
        <p className="text-muted-foreground">
          {query ? `No products found for "${query}"` : "Try searching for something else"}
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Search Results {query && `for "${query}"`}</h2>
        <p className="text-muted-foreground">{data.products.length} products found</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

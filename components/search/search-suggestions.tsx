"use client"

import { useState, useEffect } from "react"
import { Search, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useGetProductsQuery } from "@/lib/api/products-api"

interface SearchSuggestionsProps {
  query: string
  onSuggestionClick: (suggestion: string) => void
  isVisible: boolean
}

export function SearchSuggestions({ query, onSuggestionClick, isVisible }: SearchSuggestionsProps) {
  const [suggestions, setSuggestions] = useState<string[]>([])
  const { data } = useGetProductsQuery({ limit: 100 })

  useEffect(() => {
    if (!data?.products || !query || query.length < 2) {
      setSuggestions([])
      return
    }

    // Generate suggestions based on product titles and categories
    const productSuggestions = data.products
      .filter((product) => product.title.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 5)
      .map((product) => product.title)

    const categorySuggestions = Array.from(
      new Set(
        data.products
          .filter((product) => product.category.toLowerCase().includes(query.toLowerCase()))
          .map((product) => product.category),
      ),
    ).slice(0, 3)

    setSuggestions([...new Set([...productSuggestions, ...categorySuggestions])])
  }, [query, data])

  const popularSearches = ["smartphone", "laptop", "headphones", "watch", "camera"]

  if (!isVisible) return null

  return (
    <Card className="absolute top-full left-0 right-0 z-50 mt-1 max-h-96 overflow-y-auto">
      <CardContent className="p-0">
        {suggestions.length > 0 && (
          <div className="p-2">
            <div className="flex items-center gap-2 px-2 py-1 text-sm font-medium text-muted-foreground">
              <Search className="h-4 w-4" />
              Suggestions
            </div>
            {suggestions.map((suggestion, index) => (
              <Button
                key={index}
                variant="ghost"
                className="w-full justify-start text-left h-auto p-2"
                onClick={() => onSuggestionClick(suggestion)}
              >
                <Search className="h-4 w-4 mr-2 text-muted-foreground" />
                <span className="truncate">{suggestion}</span>
              </Button>
            ))}
          </div>
        )}

        {query.length === 0 && (
          <div className="p-2">
            <div className="flex items-center gap-2 px-2 py-1 text-sm font-medium text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              Popular Searches
            </div>
            {popularSearches.map((search, index) => (
              <Button
                key={index}
                variant="ghost"
                className="w-full justify-start text-left h-auto p-2"
                onClick={() => onSuggestionClick(search)}
              >
                <TrendingUp className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>{search}</span>
              </Button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

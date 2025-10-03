"use client"

import { useState } from "react"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useAppSelector, useAppDispatch } from "@/lib/hooks"
import { setSearch, setCategory, setPriceRange, setSortBy, clearFilters } from "@/lib/features/filters/filters-slice"
import { useGetCategoriesQuery } from "@/lib/api/products-api"

export function AdvancedSearch() {
  const [isOpen, setIsOpen] = useState(false)
  const [localSearch, setLocalSearch] = useState("")
  const dispatch = useAppDispatch()
  const { search, category, priceRange, sortBy } = useAppSelector((state) => state.filters)
  const { data: categories = [] } = useGetCategoriesQuery()

  const handleApplyFilters = () => {
    if (localSearch !== search) {
      dispatch(setSearch(localSearch))
    }
    setIsOpen(false)
  }

  const handleClearAll = () => {
    dispatch(clearFilters())
    setLocalSearch("")
  }

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search Input */}
      <div>
        <Label className="text-base font-semibold mb-3 block">Search Keywords</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            type="search"
            placeholder="Search products..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <Label className="text-base font-semibold mb-3 block">Category</Label>
        <Select value={category} onValueChange={(value) => dispatch(setCategory(value))}>
          <SelectTrigger>
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div>
        <Label className="text-base font-semibold mb-3 block">
          Price Range: ${priceRange[0]} - ${priceRange[1]}
        </Label>
        <Slider
          value={priceRange}
          onValueChange={(value) => dispatch(setPriceRange([value[0], value[1]]))}
          max={2000}
          min={0}
          step={10}
          className="w-full"
        />
        <div className="flex justify-between text-sm text-muted-foreground mt-1">
          <span>$0</span>
          <span>$2000+</span>
        </div>
      </div>

      {/* Sort By */}
      <div>
        <Label className="text-base font-semibold mb-3 block">Sort By</Label>
        <Select value={sortBy} onValueChange={(value) => dispatch(setSortBy(value as any))}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="title">Name (A-Z)</SelectItem>
            <SelectItem value="price-asc">Price (Low to High)</SelectItem>
            <SelectItem value="price-desc">Price (High to Low)</SelectItem>
            <SelectItem value="rating">Rating</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2">
        <Button onClick={handleApplyFilters} className="w-full">
          <Search className="h-4 w-4 mr-2" />
          Apply Filters
        </Button>
        <Button onClick={handleClearAll} variant="outline" className="w-full bg-transparent">
          <X className="h-4 w-4 mr-2" />
          Clear All
        </Button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Advanced Search */}
      <div className="hidden lg:block">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SlidersHorizontal className="h-5 w-5" />
              Advanced Search
            </CardTitle>
          </CardHeader>
          <CardContent>
            <FilterContent />
          </CardContent>
        </Card>
      </div>

      {/* Mobile Advanced Search */}
      <div className="lg:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm">
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Advanced Search
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80">
            <SheetHeader>
              <SheetTitle>Advanced Search</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  )
}

"use client"

import { useState } from "react"
import { Filter, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useAppSelector, useAppDispatch } from "@/lib/hooks"
import { setCategory, setPriceRange, setSortBy, clearFilters } from "@/lib/features/filters/filters-slice"
import { useGetCategoriesQuery } from "@/lib/api/products-api"

export function ProductFilters() {
  const [isOpen, setIsOpen] = useState(false)
  const dispatch = useAppDispatch()
  const { category, priceRange, sortBy } = useAppSelector((state) => state.filters)
  const { data: categories = [] } = useGetCategoriesQuery()

  const handleCategoryChange = (value: string) => {
    dispatch(setCategory(value))
  }

  const handlePriceRangeChange = (value: number[]) => {
    dispatch(setPriceRange([value[0], value[1]]))
  }

  const handleSortChange = (value: string) => {
    dispatch(setSortBy(value as any))
  }

  const handleClearFilters = () => {
    dispatch(clearFilters())
  }

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Sort By */}
      <div>
        <Label className="text-base font-semibold mb-3 block">Sort By</Label>
        <Select value={sortBy} onValueChange={handleSortChange}>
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

      {/* Categories */}
      <div>
        <Label className="text-base font-semibold mb-3 block">Category</Label>
        <RadioGroup value={category} onValueChange={handleCategoryChange}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="all" id="all" />
            <Label htmlFor="all" className="capitalize">
              All Categories
            </Label>
          </div>
          {categories.map((cat) => {
            const categoryValue = typeof cat === "string" ? cat : String(cat)
            const categoryLabel = categoryValue.replace(/-/g, " ")

            return (
              <div key={categoryValue} className="flex items-center space-x-2">
                <RadioGroupItem value={categoryValue} id={categoryValue} />
                <Label htmlFor={categoryValue} className="capitalize">
                  {categoryLabel}
                </Label>
              </div>
            )
          })}
        </RadioGroup>
      </div>

      {/* Price Range */}
      <div>
        <Label className="text-base font-semibold mb-3 block">
          Price Range: ${priceRange[0]} - ${priceRange[1]}
        </Label>
        <Slider
          value={priceRange}
          onValueChange={handlePriceRangeChange}
          max={2000}
          min={0}
          step={10}
          className="w-full"
        />
      </div>

      {/* Clear Filters */}
      <Button onClick={handleClearFilters} variant="outline" className="w-full bg-transparent">
        <X className="h-4 w-4 mr-2" />
        Clear All Filters
      </Button>
    </div>
  )

  return (
    <>
      {/* Desktop Filters */}
      <div className="hidden lg:block">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <FilterContent />
          </CardContent>
        </Card>
      </div>

      {/* Mobile Filters */}
      <div className="lg:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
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

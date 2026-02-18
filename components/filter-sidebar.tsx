"use client"

import { useState } from "react"
import { SlidersHorizontal, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { StarRating } from "@/components/star-rating"
import { categories, brands } from "@/lib/data"

interface FilterSidebarProps {
  selectedCategories: string[]
  setSelectedCategories: (categories: string[]) => void
  selectedBrands: string[]
  setSelectedBrands: (brands: string[]) => void
  priceRange: [number, number]
  setPriceRange: (range: [number, number]) => void
  minRating: number
  setMinRating: (rating: number) => void
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export function FilterSidebar({
  selectedCategories,
  setSelectedCategories,
  selectedBrands,
  setSelectedBrands,
  priceRange,
  setPriceRange,
  minRating,
  setMinRating,
  isOpen,
  setIsOpen,
}: FilterSidebarProps) {
  const [localPrice, setLocalPrice] = useState<[number, number]>(priceRange)

  const toggleCategory = (category: string) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category))
    } else {
      setSelectedCategories([...selectedCategories, category])
    }
  }

  const toggleBrand = (brand: string) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter((b) => b !== brand))
    } else {
      setSelectedBrands([...selectedBrands, brand])
    }
  }

  const clearAll = () => {
    setSelectedCategories([])
    setSelectedBrands([])
    setPriceRange([0, 1500])
    setLocalPrice([0, 1500])
    setMinRating(0)
  }

  const sidebarContent = (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-foreground" />
          <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Filters</h3>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground" onClick={clearAll}>
            Clear all
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 lg:hidden"
            onClick={() => setIsOpen(false)}
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Close filters</span>
          </Button>
        </div>
      </div>

      {/* Categories */}
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</h4>
        <div className="flex flex-col gap-2">
          {categories.filter((c) => c !== "All").map((category) => (
            <label key={category} className="flex cursor-pointer items-center gap-2">
              <Checkbox
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => toggleCategory(category)}
              />
              <span className="text-sm text-foreground">{category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Brand</h4>
        <div className="flex flex-col gap-2">
          {brands.map((brand) => (
            <label key={brand} className="flex cursor-pointer items-center gap-2">
              <Checkbox
                checked={selectedBrands.includes(brand)}
                onCheckedChange={() => toggleBrand(brand)}
              />
              <span className="text-sm text-foreground">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Price Range</h4>
        <Slider
          min={0}
          max={1500}
          step={10}
          value={localPrice}
          onValueChange={(v) => setLocalPrice(v as [number, number])}
          onValueCommit={(v) => setPriceRange(v as [number, number])}
          className="my-4"
        />
        <div className="flex items-center justify-between text-sm">
          <span className="rounded-md bg-secondary px-2 py-1 text-foreground">${localPrice[0]}</span>
          <span className="text-muted-foreground">to</span>
          <span className="rounded-md bg-secondary px-2 py-1 text-foreground">${localPrice[1]}</span>
        </div>
      </div>

      {/* Rating */}
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Minimum Rating</h4>
        <div className="flex flex-col gap-1.5">
          {[4, 3, 2, 1].map((rating) => (
            <button
              key={rating}
              onClick={() => setMinRating(minRating === rating ? 0 : rating)}
              className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors ${
                minRating === rating ? "bg-gold/10 text-gold" : "text-foreground hover:bg-secondary"
              }`}
            >
              <StarRating rating={rating} size={14} />
              <span className="text-muted-foreground">{"& up"}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 flex-shrink-0 lg:block">
        <div className="sticky top-28 rounded-xl border border-border bg-card p-5">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-80 max-w-[85vw] overflow-y-auto bg-card p-5 shadow-xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  )
}

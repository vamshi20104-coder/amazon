"use client"

import { useState, useMemo } from "react"
import { SlidersHorizontal, Grid3X3, LayoutList } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ProductCard } from "@/components/product-card"
import { FilterSidebar } from "@/components/filter-sidebar"
import { products } from "@/lib/data"

export function ProductGrid() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1500])
  const [minRating, setMinRating] = useState(0)
  const [sortBy, setSortBy] = useState("featured")
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) return false
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false
      if (minRating > 0 && p.rating < minRating) return false
      return true
    })

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        result.sort((a, b) => b.price - a.price)
        break
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        result.sort((a, b) => b.id - a.id)
        break
    }

    return result
  }, [selectedCategories, selectedBrands, priceRange, minRating, sortBy])

  const activeFilterCount =
    selectedCategories.length + selectedBrands.length + (minRating > 0 ? 1 : 0) + (priceRange[0] > 0 || priceRange[1] < 1500 ? 1 : 0)

  return (
    <section className="mx-auto max-w-7xl px-4 py-16" id="all-products">
      <div className="mb-8">
        <h2 className="font-serif text-3xl font-bold text-foreground">All Products</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Browse our complete collection of premium products
        </p>
      </div>

      <div className="flex gap-8">
        <FilterSidebar
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          selectedBrands={selectedBrands}
          setSelectedBrands={setSelectedBrands}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          minRating={minRating}
          setMinRating={setMinRating}
          isOpen={isFilterOpen}
          setIsOpen={setIsFilterOpen}
        />

        <div className="flex-1">
          {/* Toolbar */}
          <div className="mb-5 flex items-center justify-between rounded-lg border border-border bg-card p-3">
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                className="relative lg:hidden"
                onClick={() => setIsFilterOpen(true)}
              >
                <SlidersHorizontal className="mr-1.5 h-3.5 w-3.5" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="ml-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-gold-foreground">
                    {activeFilterCount}
                  </span>
                )}
              </Button>
              <span className="text-sm text-muted-foreground">
                {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="h-8 w-[160px] text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-20 text-center">
              <Grid3X3 className="h-10 w-10 text-muted-foreground/30" />
              <p className="mt-4 text-sm font-medium text-foreground">No products found</p>
              <p className="mt-1 text-xs text-muted-foreground">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

"use client"

import { useState } from "react"
import { ShoppingBag, Eye, Heart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { StarRating } from "@/components/star-rating"
import { useStore } from "@/lib/store"
import type { Product } from "@/lib/data"

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, setSelectedProduct } = useStore()
  const [isHovered, setIsHovered] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  )

  return (
    <div
      className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:shadow-xl hover:shadow-navy/5 hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image area */}
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          className={`h-full w-full object-cover transition-transform duration-500 ${
            isHovered ? "scale-110" : "scale-100"
          }`}
          crossOrigin="anonymous"
        />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.badge && (
            <Badge className="bg-gold text-gold-foreground text-[10px] uppercase tracking-wider font-semibold border-none">
              {product.badge}
            </Badge>
          )}
          {discount > 0 && (
            <Badge className="bg-destructive text-white text-[10px] font-semibold border-none">
              {`-${discount}%`}
            </Badge>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-card/80 backdrop-blur-sm transition-all hover:bg-card shadow-sm"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isWishlisted ? "fill-destructive text-destructive" : "text-muted-foreground"
            }`}
          />
        </button>

        {/* Hover actions */}
        <div
          className={`absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-navy/80 to-transparent p-4 pt-10 transition-all duration-300 ${
            isHovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
          }`}
        >
          <Button
            size="sm"
            className="flex-1 rounded-full bg-gold text-gold-foreground hover:bg-gold/90 text-xs font-semibold"
            onClick={() => addToCart(product)}
          >
            <ShoppingBag className="mr-1.5 h-3.5 w-3.5" />
            Add to Cart
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="rounded-full border-navy-foreground/30 bg-navy-foreground/10 text-navy-foreground hover:bg-navy-foreground/20 hover:text-navy-foreground backdrop-blur-sm"
            onClick={() => setSelectedProduct(product)}
          >
            <Eye className="h-3.5 w-3.5" />
            <span className="sr-only">Quick view</span>
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {product.brand}
        </p>
        <h3
          className="mt-1 text-sm font-medium text-card-foreground line-clamp-2 cursor-pointer hover:text-gold transition-colors"
          onClick={() => setSelectedProduct(product)}
        >
          {product.name}
        </h3>
        <div className="mt-2 flex items-center gap-1.5">
          <StarRating rating={product.rating} size={12} />
          <span className="text-xs text-muted-foreground">({product.reviews.toLocaleString()})</span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-lg font-bold text-card-foreground">${product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

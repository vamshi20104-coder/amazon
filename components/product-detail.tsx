"use client"

import { useState } from "react"
import { ShoppingBag, Heart, Minus, Plus, Check, Truck } from "lucide-react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StarRating } from "@/components/star-rating"
import { useStore } from "@/lib/store"

export function ProductDetail() {
  const { selectedProduct, setSelectedProduct, addToCart } = useStore()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  if (!selectedProduct) return null

  const discount = Math.round(
    ((selectedProduct.originalPrice - selectedProduct.price) / selectedProduct.originalPrice) * 100
  )

  const imageVariations = [
    selectedProduct.image,
    `${selectedProduct.image}&blur=0`,
    `${selectedProduct.image}&sat=-100`,
  ]

  return (
    <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto p-0 sm:p-0">
        <DialogTitle className="sr-only">{selectedProduct.name}</DialogTitle>
        <div className="grid gap-0 md:grid-cols-2">
          {/* Image gallery */}
          <div className="relative bg-secondary p-6">
            <div className="relative aspect-square overflow-hidden rounded-lg">
              <img
                src={imageVariations[selectedImage]}
                alt={selectedProduct.name}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                crossOrigin="anonymous"
              />
              {selectedProduct.badge && (
                <Badge className="absolute left-3 top-3 bg-gold text-gold-foreground text-[10px] uppercase tracking-wider font-semibold border-none">
                  {selectedProduct.badge}
                </Badge>
              )}
            </div>
            <div className="mt-3 flex gap-2">
              {imageVariations.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`h-16 w-16 overflow-hidden rounded-md border-2 transition-all ${
                    selectedImage === index
                      ? "border-gold ring-2 ring-gold/20"
                      : "border-border opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" crossOrigin="anonymous" />
                </button>
              ))}
            </div>
          </div>

          {/* Product info */}
          <div className="flex flex-col p-6">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {selectedProduct.brand}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-foreground">
              {selectedProduct.name}
            </h2>
            <div className="mt-2 flex items-center gap-2">
              <StarRating rating={selectedProduct.rating} />
              <span className="text-sm font-medium text-foreground">{selectedProduct.rating}</span>
              <span className="text-sm text-muted-foreground">
                ({selectedProduct.reviews.toLocaleString()} reviews)
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-foreground">${selectedProduct.price}</span>
              {discount > 0 && (
                <>
                  <span className="text-lg text-muted-foreground line-through">
                    ${selectedProduct.originalPrice}
                  </span>
                  <Badge className="bg-destructive/10 text-destructive text-xs border-none">
                    {`Save ${discount}%`}
                  </Badge>
                </>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {selectedProduct.description}
            </p>

            {/* Stock status */}
            <div className="mt-4 flex items-center gap-2">
              <Check className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-600">In Stock</span>
            </div>

            {/* Quantity selector */}
            <div className="mt-5 flex items-center gap-4">
              <span className="text-sm font-medium text-foreground">Quantity</span>
              <div className="flex items-center rounded-lg border border-border">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex h-9 w-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="flex h-9 w-10 items-center justify-center text-sm font-medium text-foreground tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex h-9 w-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex gap-3">
              <Button
                className="flex-1 rounded-full bg-gold py-6 text-sm font-semibold text-gold-foreground hover:bg-gold/90"
                onClick={() => {
                  addToCart(selectedProduct, quantity)
                  setSelectedProduct(null)
                }}
              >
                <ShoppingBag className="mr-2 h-4 w-4" />
                Add to Cart
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-12 w-12 rounded-full border-border"
              >
                <Heart className="h-4 w-4" />
                <span className="sr-only">Add to wishlist</span>
              </Button>
            </div>

            {/* Shipping info */}
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-secondary/50 px-3 py-2">
              <Truck className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                Free shipping on orders over $150
              </span>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="specs" className="mt-6">
              <TabsList className="w-full">
                <TabsTrigger value="specs" className="flex-1 text-xs">Specifications</TabsTrigger>
                <TabsTrigger value="reviews" className="flex-1 text-xs">Reviews</TabsTrigger>
              </TabsList>
              <TabsContent value="specs" className="mt-3">
                <div className="flex flex-col gap-2">
                  {Object.entries(selectedProduct.specs).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between rounded-md bg-secondary/30 px-3 py-2 text-sm"
                    >
                      <span className="text-muted-foreground">{key}</span>
                      <span className="font-medium text-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="reviews" className="mt-3">
                <div className="flex flex-col items-center gap-2 py-8 text-center">
                  <StarRating rating={selectedProduct.rating} size={20} />
                  <p className="text-2xl font-bold text-foreground">{selectedProduct.rating} / 5</p>
                  <p className="text-sm text-muted-foreground">
                    Based on {selectedProduct.reviews.toLocaleString()} reviews
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

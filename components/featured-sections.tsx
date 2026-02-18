"use client"

import { Flame, TrendingUp, Zap } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import { CountdownTimer } from "@/components/countdown-timer"
import { products } from "@/lib/data"

export function TrendingProducts() {
  const trending = products.filter((p) => p.badge === "Trending" || p.rating >= 4.8).slice(0, 4)

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/10">
          <TrendingUp className="h-5 w-5 text-gold" />
        </div>
        <div>
          <h2 className="font-serif text-2xl font-bold text-foreground">Trending Now</h2>
          <p className="text-sm text-muted-foreground">Most popular picks this week</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {trending.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export function BestSellers() {
  const bestSellers = products.filter((p) => p.badge === "Best Seller" || p.reviews > 2000).slice(0, 4)

  return (
    <section className="bg-secondary/50 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/10">
            <Flame className="h-5 w-5 text-gold" />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground">Best Sellers</h2>
            <p className="text-sm text-muted-foreground">Loved by thousands of customers</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function LimitedDeals() {
  const deals = products.filter((p) => p.badge === "Hot Deal" || (p.originalPrice - p.price) / p.originalPrice > 0.2).slice(0, 4)

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
            <Zap className="h-5 w-5 text-destructive" />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground">Limited Deals</h2>
            <p className="text-sm text-muted-foreground">Hurry, these offers expire soon</p>
          </div>
        </div>
        <CountdownTimer />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {deals.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

"use client"

import { StoreProvider } from "@/lib/store"
import { Navigation } from "@/components/navigation"
import { HeroBanner } from "@/components/hero-banner"
import { TrendingProducts, BestSellers, LimitedDeals } from "@/components/featured-sections"
import { ProductGrid } from "@/components/product-grid"
import { ProductDetail } from "@/components/product-detail"
import { CartDrawer } from "@/components/cart-drawer"
import { SiteFooter } from "@/components/site-footer"

export default function Home() {
  return (
    <StoreProvider>
      <div className="flex min-h-screen flex-col">
        <Navigation />
        <main className="flex-1">
          <HeroBanner />
          <TrendingProducts />
          <BestSellers />
          <LimitedDeals />
          <ProductGrid />
        </main>
        <SiteFooter />
        <ProductDetail />
        <CartDrawer />
      </div>
    </StoreProvider>
  )
}

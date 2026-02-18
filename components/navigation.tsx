"use client"

import { useState, useRef, useEffect } from "react"
import { Search, ShoppingBag, User, Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useStore } from "@/lib/store"
import { categories } from "@/lib/data"

export function Navigation() {
  const { cartCount, setIsCartOpen } = useStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const categoriesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (categoriesRef.current && !categoriesRef.current.contains(event.target as Node)) {
        setIsCategoriesOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const suggestions = [
    "Wireless headphones",
    "Smart watch",
    "Laptop deals",
    "Home office",
    "Fitness tracker",
  ].filter((s) => s.toLowerCase().includes(searchQuery.toLowerCase()) && searchQuery.length > 0)

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-navy/95 backdrop-blur-xl shadow-lg shadow-navy/10"
          : "bg-navy"
      }`}
    >
      {/* Top bar */}
      <div className="border-b border-navy-light/50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs text-navy-foreground/60">
          <span>Free shipping on orders over $150</span>
          <div className="hidden items-center gap-4 sm:flex">
            <span>Track Order</span>
            <span>Help Center</span>
            <span>Gift Cards</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        {/* Logo */}
        <a href="#" className="flex-shrink-0">
          <h1 className="font-serif text-2xl font-bold tracking-wider text-navy-foreground">
            LUX<span className="text-gold">E</span>
          </h1>
        </a>

        {/* Categories dropdown - desktop */}
        <div className="relative hidden lg:block" ref={categoriesRef}>
          <Button
            variant="ghost"
            className="text-navy-foreground/80 hover:text-navy-foreground hover:bg-navy-light/50"
            onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
          >
            <Menu className="mr-1.5 h-4 w-4" />
            Categories
            <ChevronDown className={`ml-1 h-3.5 w-3.5 transition-transform ${isCategoriesOpen ? "rotate-180" : ""}`} />
          </Button>
          {isCategoriesOpen && (
            <div className="absolute left-0 top-full mt-2 w-56 rounded-lg border border-border bg-card p-2 shadow-xl">
              {categories.filter((c) => c !== "All").map((category) => (
                <button
                  key={category}
                  className="flex w-full items-center rounded-md px-3 py-2 text-sm text-card-foreground transition-colors hover:bg-secondary"
                  onClick={() => setIsCategoriesOpen(false)}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search bar */}
        <div className="relative mx-4 hidden flex-1 md:block">
          <div
            className={`flex items-center rounded-lg border transition-all duration-200 ${
              isSearchFocused
                ? "border-gold bg-navy-foreground/10 ring-2 ring-gold/20"
                : "border-navy-light bg-navy-light/40"
            }`}
          >
            <Search className="ml-3 h-4 w-4 text-navy-foreground/50" />
            <input
              type="text"
              placeholder="Search for products, brands, and more..."
              className="flex-1 bg-transparent px-3 py-2 text-sm text-navy-foreground placeholder:text-navy-foreground/40 focus:outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
            />
          </div>
          {isSearchFocused && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1 rounded-lg border border-border bg-card p-1 shadow-xl">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-card-foreground hover:bg-secondary"
                  onClick={() => setSearchQuery(suggestion)}
                >
                  <Search className="h-3.5 w-3.5 text-muted-foreground" />
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="text-navy-foreground/80 hover:text-navy-foreground hover:bg-navy-light/50"
          >
            <User className="h-5 w-5" />
            <span className="sr-only">Account</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="relative text-navy-foreground/80 hover:text-navy-foreground hover:bg-navy-light/50"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <Badge className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold p-0 text-[10px] font-bold text-gold-foreground">
                {cartCount}
              </Badge>
            )}
            <span className="sr-only">Cart</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-navy-foreground/80 hover:text-navy-foreground hover:bg-navy-light/50 md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">Menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile search */}
      <div className="border-t border-navy-light/30 px-4 py-2 md:hidden">
        <div className="flex items-center rounded-lg border border-navy-light bg-navy-light/40">
          <Search className="ml-3 h-4 w-4 text-navy-foreground/50" />
          <input
            type="text"
            placeholder="Search products..."
            className="flex-1 bg-transparent px-3 py-2 text-sm text-navy-foreground placeholder:text-navy-foreground/40 focus:outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="border-t border-navy-light/30 bg-navy px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {categories.filter((c) => c !== "All").map((category) => (
              <button
                key={category}
                className="rounded-md px-3 py-2 text-left text-sm text-navy-foreground/80 transition-colors hover:bg-navy-light/40 hover:text-navy-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {category}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

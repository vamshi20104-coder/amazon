"use client"

import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { heroSlides } from "@/lib/data"

export function HeroBanner() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % heroSlides.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }, [])

  useEffect(() => {
    const interval = setInterval(next, 6000)
    return () => clearInterval(interval)
  }, [next])

  return (
    <section className="relative overflow-hidden bg-navy" aria-label="Promotional banner">
      <div className="relative h-[400px] sm:h-[480px] lg:h-[560px]">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === current ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          >
            {/* Background image */}
            <div className="absolute inset-0">
              <img
                src={slide.image}
                alt=""
                className="h-full w-full object-cover"
                crossOrigin="anonymous"
              />
              <div className="absolute inset-0 bg-navy/70" />
            </div>

            {/* Content */}
            <div className="relative flex h-full items-center">
              <div className="mx-auto w-full max-w-7xl px-4">
                <div className="max-w-xl">
                  <span className="mb-3 inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-xs font-medium uppercase tracking-widest text-gold">
                    Exclusive Collection
                  </span>
                  <h2 className="font-serif text-4xl font-bold leading-tight text-navy-foreground sm:text-5xl lg:text-6xl">
                    {slide.title}
                  </h2>
                  <p className="mt-4 text-lg text-navy-foreground/70">{slide.subtitle}</p>
                  <div className="mt-8 flex gap-3">
                    <Button className="rounded-full bg-gold px-8 py-6 text-sm font-semibold text-gold-foreground hover:bg-gold/90 transition-colors">
                      {slide.cta}
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-full border-navy-foreground/20 bg-transparent px-8 py-6 text-sm text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground"
                    >
                      Learn More
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-navy-foreground/20 bg-navy/50 text-navy-foreground backdrop-blur-sm transition-all hover:bg-navy/80"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-navy-foreground/20 bg-navy/50 text-navy-foreground backdrop-blur-sm transition-all hover:bg-navy/80"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current ? "w-8 bg-gold" : "w-2 bg-navy-foreground/30"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

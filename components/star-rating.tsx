import { Star } from "lucide-react"

export function StarRating({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => {
        const filled = i < Math.floor(rating)
        const partial = !filled && i < rating
        return (
          <Star
            key={i}
            className={`${filled ? "fill-gold text-gold" : partial ? "fill-gold/50 text-gold" : "fill-muted text-muted"}`}
            style={{ width: size, height: size }}
          />
        )
      })}
    </div>
  )
}

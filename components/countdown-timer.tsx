"use client"

import { useState, useEffect } from "react"

function getTimeLeft() {
  const now = new Date()
  const endOfDay = new Date(now)
  endOfDay.setHours(23, 59, 59, 999)
  const diff = endOfDay.getTime() - now.getTime()

  return {
    hours: Math.floor(diff / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  }
}

export function CountdownTimer() {
  const [time, setTime] = useState(getTimeLeft)

  useEffect(() => {
    const interval = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-center gap-2" aria-label="Time remaining for deal">
      {Object.entries(time).map(([label, value]) => (
        <div key={label} className="flex items-center gap-2">
          <div className="flex flex-col items-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-lg font-bold text-navy-foreground tabular-nums sm:h-14 sm:w-14 sm:text-xl">
              {String(value).padStart(2, "0")}
            </span>
            <span className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
              {label}
            </span>
          </div>
          {label !== "seconds" && (
            <span className="mb-4 text-xl font-bold text-gold">:</span>
          )}
        </div>
      ))}
    </div>
  )
}

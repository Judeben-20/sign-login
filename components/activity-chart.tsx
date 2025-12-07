"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

const data = [
  { month: "Jan", value: 65 },
  { month: "Feb", value: 45 },
  { month: "Mar", value: 78 },
  { month: "Apr", value: 52 },
  { month: "May", value: 89 },
  { month: "Jun", value: 72 },
  { month: "Jul", value: 95 },
]

export function ActivityChart() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredBar, setHoveredBar] = useState<number | null>(null)
  const maxValue = Math.max(...data.map((d) => d.value))

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={cn(
        "p-6 rounded-2xl bg-card/40 backdrop-blur-xl border border-border/50",
        "transform transition-all duration-500",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      )}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Activity Overview</h3>
          <p className="text-sm text-muted-foreground">Monthly performance metrics</p>
        </div>
        <select className="px-3 py-2 rounded-xl bg-input border border-border/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
          <option>Last 7 months</option>
          <option>Last 12 months</option>
          <option>This year</option>
        </select>
      </div>

      <div className="flex items-end justify-between gap-2 h-48">
        {data.map((item, index) => {
          const height = (item.value / maxValue) * 100
          const isHovered = hoveredBar === index

          return (
            <div
              key={item.month}
              className="flex-1 flex flex-col items-center gap-2"
              onMouseEnter={() => setHoveredBar(index)}
              onMouseLeave={() => setHoveredBar(null)}
            >
              <div className="relative w-full flex justify-center">
                {isHovered && (
                  <div className="absolute -top-8 px-2 py-1 rounded-lg bg-primary text-primary-foreground text-xs font-medium animate-in fade-in zoom-in-95 duration-200">
                    {item.value}%
                  </div>
                )}
                <div
                  className={cn(
                    "w-full max-w-10 rounded-t-lg transition-all duration-500 ease-out cursor-pointer",
                    "bg-gradient-to-t from-primary to-accent",
                    isHovered && "shadow-lg shadow-primary/30",
                  )}
                  style={{
                    height: isVisible ? `${height}%` : "0%",
                    transitionDelay: `${index * 50}ms`,
                  }}
                />
              </div>
              <span className="text-xs text-muted-foreground">{item.month}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

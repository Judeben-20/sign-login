"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"
import { TrendingUp, TrendingDown } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string
  change: string
  icon: LucideIcon
  trend: "up" | "down"
  delay?: number
}

export function StatsCard({ title, value, change, icon: Icon, trend, delay = 0 }: StatsCardProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative overflow-hidden p-6 rounded-2xl",
        "bg-card/40 backdrop-blur-xl border border-border/50",
        "transform transition-all duration-500 ease-out",
        "hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      )}
    >
      {/* Hover glow effect */}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 transition-opacity duration-300",
          isHovered && "opacity-100",
        )}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div
            className={cn(
              "p-3 rounded-xl transition-all duration-300",
              "bg-gradient-to-br from-primary/20 to-accent/20",
              isHovered && "scale-110",
            )}
          >
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <div
            className={cn(
              "flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-lg",
              trend === "up" ? "text-green-400 bg-green-400/10" : "text-red-400 bg-red-400/10",
            )}
          >
            {trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {change}
          </div>
        </div>
        <p className="text-muted-foreground text-sm mb-1">{title}</p>
        <p className="text-2xl md:text-3xl font-bold text-foreground">{value}</p>
      </div>
    </div>
  )
}

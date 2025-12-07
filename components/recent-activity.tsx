"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { User, ShoppingBag, CreditCard, Star } from "lucide-react"

const activities = [
  {
    icon: User,
    title: "New user registered",
    description: "Sarah joined the platform",
    time: "2 min ago",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: ShoppingBag,
    title: "New order placed",
    description: "Order #1234 - $299.00",
    time: "15 min ago",
    color: "from-primary to-accent",
  },
  {
    icon: CreditCard,
    title: "Payment received",
    description: "Invoice #5678 paid",
    time: "1 hour ago",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Star,
    title: "New review",
    description: "5-star rating received",
    time: "3 hours ago",
    color: "from-yellow-500 to-orange-500",
  },
]

export function RecentActivity() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={cn(
        "p-6 rounded-2xl bg-card/40 backdrop-blur-xl border border-border/50 h-full",
        "transform transition-all duration-500",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      )}
    >
      <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h3>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div
            key={index}
            className={cn(
              "flex items-start gap-3 p-3 rounded-xl transition-all duration-300",
              "hover:bg-secondary/30 cursor-pointer group",
              "transform",
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0",
            )}
            style={{ transitionDelay: `${(index + 1) * 100}ms` }}
          >
            <div
              className={cn(
                "p-2 rounded-lg bg-gradient-to-br transition-transform duration-300",
                activity.color,
                "group-hover:scale-110",
              )}
            >
              <activity.icon className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground text-sm">{activity.title}</p>
              <p className="text-xs text-muted-foreground truncate">{activity.description}</p>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

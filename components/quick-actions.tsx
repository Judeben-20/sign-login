"use client"

import { useState, useEffect } from "react"
import { AnimatedButton } from "@/components/animated-button"
import { cn } from "@/lib/utils"
import { Plus, Download, Send, FileText } from "lucide-react"

const actions = [
  { icon: Plus, label: "Create New", variant: "primary" as const },
  { icon: Download, label: "Export Data", variant: "secondary" as const },
  { icon: Send, label: "Send Report", variant: "secondary" as const },
  { icon: FileText, label: "View Docs", variant: "outline" as const },
]

export function QuickActions() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 400)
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
      <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>

      <div className="flex flex-wrap gap-3">
        {actions.map((action, index) => (
          <div
            key={action.label}
            className={cn(
              "transform transition-all duration-300",
              isVisible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
            )}
            style={{ transitionDelay: `${(index + 1) * 100}ms` }}
          >
            <AnimatedButton variant={action.variant} className="px-4 py-2 md:px-6 md:py-3 text-sm">
              <action.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{action.label}</span>
            </AnimatedButton>
          </div>
        ))}
      </div>
    </div>
  )
}

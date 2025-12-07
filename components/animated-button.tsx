"use client"

import type React from "react"

import { useState } from "react"
import { cn } from "@/lib/utils"

interface AnimatedButtonProps {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "outline"
  className?: string
  onClick?: () => void
  type?: "button" | "submit" | "reset"
  disabled?: boolean
}

export function AnimatedButton({
  children,
  variant = "primary",
  className,
  onClick,
  type = "button",
  disabled = false,
}: AnimatedButtonProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([])

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const id = Date.now()

    setRipples((prev) => [...prev, { x, y, id }])
    setTimeout(() => {
      setRipples((prev) => prev.filter((ripple) => ripple.id !== id))
    }, 600)

    onClick?.()
  }

  const baseStyles = cn(
    "relative overflow-hidden px-8 py-4 rounded-xl font-semibold text-base",
    "transition-all duration-300 ease-out",
    "transform active:scale-95",
    "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent",
    "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none",
  )

  const variantStyles = {
    primary: cn(
      "bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%]",
      "text-primary-foreground shadow-lg shadow-primary/25",
      "hover:shadow-xl hover:shadow-primary/40 hover:bg-[position:100%_0]",
      "focus:ring-primary",
    ),
    secondary: cn(
      "bg-secondary/80 backdrop-blur-sm text-secondary-foreground",
      "border border-border/50",
      "hover:bg-secondary hover:border-primary/50",
      "focus:ring-secondary",
    ),
    outline: cn(
      "bg-transparent border-2 border-primary/50 text-primary-foreground",
      "hover:bg-primary/10 hover:border-primary",
      "focus:ring-primary",
    ),
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(baseStyles, variantStyles[variant], className)}
    >
      {/* Shimmer effect */}
      <span
        className={cn(
          "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent",
          "translate-x-[-200%] transition-transform duration-700",
          isHovered && "translate-x-[200%]",
        )}
      />

      {/* Ripple effects */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-white/30 animate-ping"
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            width: 20,
            height: 20,
          }}
        />
      ))}

      {/* Glow effect on hover */}
      <span
        className={cn(
          "absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300",
          "bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20",
          isHovered && "opacity-100",
        )}
      />

      {/* Button content */}
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </button>
  )
}

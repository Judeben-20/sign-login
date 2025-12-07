"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { AnimatedButton } from "./animated-button"
import { cn } from "@/lib/utils"
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Sparkles, AlertCircle } from "lucide-react"

export function AuthForm() {
  const router = useRouter()
  const { signup, login } = useAuth()
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  })
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (isLogin) {
      const result = login(formData.email, formData.password)
      if (!result.success) {
        setError(result.error || "Login failed")
        setIsLoading(false)
        return
      }
    } else {
      if (!formData.name.trim()) {
        setError("Please enter your name")
        setIsLoading(false)
        return
      }
      const result = signup(formData.name, formData.email, formData.password)
      if (!result.success) {
        setError(result.error || "Signup failed")
        setIsLoading(false)
        return
      }
    }

    router.push("/dashboard")
  }

  const handleModeSwitch = (loginMode: boolean) => {
    setIsLogin(loginMode)
    setError(null)
  }

  const inputContainerStyles = cn("relative group transition-all duration-300")

  const inputStyles = cn(
    "w-full px-12 py-4 rounded-xl",
    "bg-input/50 backdrop-blur-md",
    "border border-border/50 text-foreground placeholder:text-muted-foreground",
    "transition-all duration-300",
    "focus:outline-none focus:border-primary focus:bg-input/70",
    "focus:shadow-lg focus:shadow-primary/20",
  )

  const iconStyles = cn(
    "absolute left-4 top-1/2 -translate-y-1/2",
    "text-muted-foreground transition-colors duration-300",
    "group-focus-within:text-primary",
  )

  return (
    <div className="w-full max-w-md mx-auto">
      <div
        className={cn(
          "relative p-8 md:p-10 rounded-3xl",
          "bg-card backdrop-blur-xl",
          "border border-border/50",
          "shadow-2xl shadow-primary/10",
          "animate-in fade-in slide-in-from-bottom-4 duration-700",
        )}
      >
        <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-primary/50 via-accent/50 to-primary/50 opacity-50 blur-sm -z-10" />

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent mb-4 animate-pulse">
            <Sparkles className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">{isLogin ? "Welcome Back" : "Create Account"}</h1>
          <p className="text-muted-foreground">
            {isLogin ? "Enter your credentials to access your account" : "Sign up to get started with your journey"}
          </p>
        </div>

        <div className="flex p-1 mb-8 rounded-xl bg-secondary/50 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => handleModeSwitch(true)}
            className={cn(
              "flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300",
              isLogin ? "bg-primary text-primary-foreground shadow-lg" : "text-muted-foreground hover:text-foreground",
            )}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => handleModeSwitch(false)}
            className={cn(
              "flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300",
              !isLogin ? "bg-primary text-primary-foreground shadow-lg" : "text-muted-foreground hover:text-foreground",
            )}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/30 flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
            <AlertCircle className="w-5 h-5 text-destructive shrink-0" />
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div
            className={cn(
              "overflow-hidden transition-all duration-500 ease-out",
              isLogin ? "max-h-0 opacity-0" : "max-h-24 opacity-100",
            )}
          >
            <div className={inputContainerStyles}>
              <User className={cn(iconStyles, "w-5 h-5")} />
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                onFocus={() => setFocusedField("name")}
                onBlur={() => setFocusedField(null)}
                className={inputStyles}
              />
              <div
                className={cn(
                  "absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-primary to-accent",
                  "transition-all duration-300",
                  focusedField === "name" ? "w-full" : "w-0",
                )}
              />
            </div>
          </div>

          <div className={inputContainerStyles}>
            <Mail className={cn(iconStyles, "w-5 h-5")} />
            <input
              type="email"
              placeholder="Email Address"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
              className={inputStyles}
            />
            <div
              className={cn(
                "absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-primary to-accent",
                "transition-all duration-300",
                focusedField === "email" ? "w-full" : "w-0",
              )}
            />
          </div>

          <div className={inputContainerStyles}>
            <Lock className={cn(iconStyles, "w-5 h-5")} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
              minLength={6}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField(null)}
              className={cn(inputStyles, "pr-12")}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
            <div
              className={cn(
                "absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-primary to-accent",
                "transition-all duration-300",
                focusedField === "password" ? "w-full" : "w-0",
              )}
            />
          </div>

          {isLogin && (
            <div className="text-right">
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Forgot password?
              </a>
            </div>
          )}

          <AnimatedButton type="submit" variant="primary" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <svg
                  className="animate-spin h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                {isLogin ? "Signing In..." : "Creating Account..."}
              </>
            ) : (
              <>
                {isLogin ? "Sign In" : "Create Account"}
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </AnimatedButton>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/50" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-card text-muted-foreground">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <AnimatedButton variant="secondary" className="py-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </AnimatedButton>
            <AnimatedButton variant="secondary" className="py-3">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </AnimatedButton>
          </div>
        </form>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => handleModeSwitch(!isLogin)}
            className="text-primary hover:underline font-medium"
          >
            {isLogin ? "Sign up" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  )
}

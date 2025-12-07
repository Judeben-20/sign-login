"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"

interface User {
  name: string
  email: string
}

interface StoredUser extends User {
  password: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  signup: (name: string, email: string, password: string) => { success: boolean; error?: string }
  login: (email: string, password: string) => { success: boolean; error?: string }
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const signup = (name: string, email: string, password: string) => {
    // Get existing users from localStorage
    const existingUsers: StoredUser[] = JSON.parse(localStorage.getItem("users") || "[]")

    // Check if user already exists
    if (existingUsers.find((u) => u.email === email)) {
      return { success: false, error: "An account with this email already exists. Please login instead." }
    }

    // Add new user
    const newUser: StoredUser = { name, email, password }
    existingUsers.push(newUser)
    localStorage.setItem("users", JSON.stringify(existingUsers))

    // Set current user session
    const sessionUser: User = { name, email }
    localStorage.setItem("currentUser", JSON.stringify(sessionUser))
    setUser(sessionUser)

    return { success: true }
  }

  const login = (email: string, password: string) => {
    // Get existing users from localStorage
    const existingUsers: StoredUser[] = JSON.parse(localStorage.getItem("users") || "[]")

    // Find user with matching email
    const foundUser = existingUsers.find((u) => u.email === email)

    if (!foundUser) {
      return { success: false, error: "No account found with this email. Please sign up first." }
    }

    if (foundUser.password !== password) {
      return { success: false, error: "Incorrect password. Please try again." }
    }

    // Set current user session
    const sessionUser: User = { name: foundUser.name, email: foundUser.email }
    localStorage.setItem("currentUser", JSON.stringify(sessionUser))
    setUser(sessionUser)

    return { success: true }
  }

  const logout = () => {
    localStorage.removeItem("currentUser")
    setUser(null)
    router.push("/")
  }

  return <AuthContext.Provider value={{ user, isLoading, signup, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

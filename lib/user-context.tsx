"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

interface User {
  id: string
  phone: string
  name: string
  email?: string
}

interface UserContextType {
  user: User | null
  setUser: (user: User | null) => void
  userPhone: string
  loading: boolean
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Try to restore user from localStorage (only on client side)
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user")
      const phone = localStorage.getItem("userPhone")

      if (storedUser && phone) {
        try {
          setUser(JSON.parse(storedUser))
        } catch (error) {
          console.error("Failed to parse stored user:", error)
        }
      }
    }

    setLoading(false)
  }, [])

  const userPhone = 
    user?.phone || 
    (typeof window !== "undefined" ? localStorage.getItem("userPhone") : null) || 
    "9999999999"

  const handleSetUser = (newUser: User | null) => {
    setUser(newUser)
    if (typeof window !== "undefined") {
      if (newUser) {
        localStorage.setItem("user", JSON.stringify(newUser))
        localStorage.setItem("userPhone", newUser.phone)
      } else {
        localStorage.removeItem("user")
        localStorage.removeItem("userPhone")
      }
    }
  }

  return (
    <UserContext.Provider
      value={{
        user,
        setUser: handleSetUser,
        userPhone,
        loading,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error("useUser must be used within UserProvider")
  }
  return context
}

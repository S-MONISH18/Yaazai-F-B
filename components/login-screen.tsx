"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sprout, ArrowLeft } from "lucide-react"
import { authAPI } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { useUser } from "@/lib/user-context"

interface LoginScreenProps {
  onLoginSuccess: () => void
  onBackToSignup?: () => void
}

export function LoginScreen({ onLoginSuccess, onBackToSignup }: LoginScreenProps) {
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const { setUser } = useUser()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (phone.length !== 10 || !password) return

    setLoading(true)
    try {
      const response = await authAPI.login(phone, password)
      
      if (response.user) {
        setUser({
          id: response.user.id,
          phone: response.user.phone,
          name: response.user.name,
          email: response.user.email,
        })
      }

      // Store token if provided
      if (response.token) {
        localStorage.setItem("authToken", response.token)
      }

      toast({
        title: "Success",
        description: "Login successful!",
      })
      onLoginSuccess()
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to login",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="w-full max-w-[420px] min-w-[320px]">
        <div className="flex flex-col gap-6">
          {onBackToSignup && (
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={onBackToSignup}
                className="h-10 w-10 shrink-0"
                aria-label="Go back"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary">
                <Sprout className="w-6 h-6 text-primary-foreground" />
              </div>
            </div>
          )}

          {!onBackToSignup && (
            <div className="flex items-center justify-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-primary">
                <Sprout className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>
          )}

          {/* Headline */}
          <div className={onBackToSignup ? "space-y-2" : "text-center space-y-2"}>
            <h1 className="text-[22px] font-semibold text-foreground leading-relaxed">
              {onBackToSignup ? "Login to your account" : "Sell your harvest faster"}
            </h1>
            <p className="text-[15px] text-muted-foreground leading-relaxed max-w-[360px]">
              {"Enter your phone number and password to login."}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="w-full space-y-4">
            {/* Phone Input */}
            <div className="flex gap-3">
              <div className="flex items-center justify-center px-4 h-[52px] rounded-lg border border-input bg-background text-foreground font-medium">
                {"+91"}
              </div>
              <Input
                type="tel"
                placeholder="Enter phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                className="flex-1 h-[52px] text-[15px]"
                maxLength={10}
              />
            </div>

            {/* Password Input */}
            <Input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-[52px] text-[15px]"
            />

            <Button type="submit" className="w-full h-[52px] text-[15px] font-semibold" disabled={phone.length !== 10 || !password || loading}>
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>

          {onBackToSignup && (
            <div className="text-center">
              <button
                onClick={onBackToSignup}
                className="text-[14px] text-muted-foreground hover:text-foreground transition-colors"
              >
                {"Don't have an account? "}
                <span className="font-semibold text-primary">{"Sign up"}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

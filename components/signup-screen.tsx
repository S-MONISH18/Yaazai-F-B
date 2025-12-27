"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sprout, ArrowLeft } from "lucide-react"
import { authAPI } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { useUser } from "@/lib/user-context"

interface SignupScreenProps {
  onSignupComplete: () => void
  onBackToLogin: () => void
}

export function SignupScreen({ onSignupComplete, onBackToLogin }: SignupScreenProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const { setUser } = useUser()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || formData.phone.length !== 10 || !formData.password) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    if (formData.password.length < 6) {
      toast({
        title: "Error",
        description: "Password must be at least 6 characters",
        variant: "destructive",
      })
      return
    }

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    try {
      const response = await authAPI.signup(
        formData.phone,
        formData.name,
        formData.password,
        formData.email || undefined
      )

      if (response.user) {
        setUser({
          id: response.user.id,
          phone: response.user.phone,
          name: response.user.name,
          email: response.user.email,
        })
      }

      toast({
        title: "Success",
        description: "Account created successfully! You can now login.",
      })
      onSignupComplete()
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create account",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handlePhoneChange = (value: string) => {
    setFormData((prev) => ({ ...prev, phone: value.replace(/\D/g, "").slice(0, 10) }))
  }

  const isFormValid = 
    formData.name && 
    formData.phone.length === 10 && 
    formData.password && 
    formData.password === formData.confirmPassword &&
    formData.password.length >= 6

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6 py-12">
      <div className="w-full max-w-[420px] min-w-[320px]">
        <div className="flex flex-col gap-6">
          {/* Header with back button */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBackToLogin}
              className="h-10 w-10 shrink-0"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary">
              <Sprout className="w-6 h-6 text-primary-foreground" />
            </div>
          </div>

          {/* Headline */}
          <div className="space-y-2">
            <h1 className="text-[22px] font-semibold text-foreground leading-relaxed">{"Create your account"}</h1>
            <p className="text-[15px] text-muted-foreground leading-relaxed">
              {"Enter your details to start selling your harvest"}
            </p>
          </div>

          {/* Signup Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-[14px] font-medium text-foreground">
                {"Full Name"}
              </label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                className="h-[52px] text-[15px]"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="phone" className="text-[14px] font-medium text-foreground">
                {"Phone Number"}
              </label>
              <div className="flex gap-3">
                <div className="flex items-center justify-center px-4 h-[52px] rounded-lg border border-input bg-background text-foreground font-medium">
                  {"+91"}
                </div>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  className="flex-1 h-[52px] text-[15px]"
                  maxLength={10}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-[14px] font-medium text-foreground">
                {"Email (Optional)"}
              </label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                className="h-[52px] text-[15px]"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-[14px] font-medium text-foreground">
                {"Password"}
              </label>
              <Input
                id="password"
                type="password"
                placeholder="Create a password (min 6 characters)"
                value={formData.password}
                onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                className="h-[52px] text-[15px]"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="confirmPassword" className="text-[14px] font-medium text-foreground">
                {"Confirm Password"}
              </label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                className="h-[52px] text-[15px]"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-[52px] text-[15px] font-semibold mt-6" 
              disabled={!isFormValid || loading}
            >
              {loading ? "Creating account..." : "Sign up"}
            </Button>
          </form>

          {/* Login Link */}
          <div className="text-center">
            <button
              onClick={onBackToLogin}
              className="text-[14px] text-muted-foreground hover:text-foreground transition-colors"
            >
              {"Already have an account? "}
              <span className="font-semibold text-primary">{"Login"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

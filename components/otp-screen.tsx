"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft } from "lucide-react"
import { authAPI } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { useUser } from "@/lib/user-context"

interface OtpScreenProps {
  phoneNumber: string
  onVerify: () => void
  userData?: { name: string; village: string; district: string }
}

export function OtpScreen({ phoneNumber, onVerify, userData }: OtpScreenProps) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [timer, setTimer] = useState(30)
  const [loading, setLoading] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const { toast } = useToast()
  const { setUser } = useUser()

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000)
      return () => clearInterval(interval)
    }
  }, [timer])

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value[0]
    if (!/^\d*$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleVerify = async () => {
    if (!otp.every((digit) => digit !== "")) return

    setLoading(true)
    try {
      const otpCode = otp.join("")
      const response = await authAPI.verifyOtp(phoneNumber, otpCode)
      
      // Store user data in context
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
        description: "OTP verified successfully!",
      })
      // Store token if returned
      onVerify()
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to verify OTP",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="w-full max-w-[420px] min-w-[320px]">
        <div className="flex flex-col gap-8">
          <button className="self-start p-2 -ml-2 rounded-lg hover:bg-muted transition-colors">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>

          <div className="space-y-2">
            <h1 className="text-[22px] font-semibold text-foreground leading-relaxed">{"Enter verification code"}</h1>
            <p className="text-[15px] text-muted-foreground leading-relaxed">
              {"Sent to +91 "}
              {phoneNumber}
            </p>
            {userData && (
              <div className="space-y-1">
                <p className="text-[15px] text-muted-foreground leading-relaxed">
                  {"Name: "} {userData.name}
                </p>
                <p className="text-[15px] text-muted-foreground leading-relaxed">
                  {"Village: "} {userData.village}
                </p>
                <p className="text-[15px] text-muted-foreground leading-relaxed">
                  {"District: "} {userData.district}
                </p>
              </div>
            )}
          </div>

          <div className="flex gap-3 justify-between">
            {otp.map((digit, index) => (
              <Input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el
                }}
                type="tel"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-[52px] h-[52px] text-center text-lg font-semibold"
              />
            ))}
          </div>

          <p className="text-[15px] text-muted-foreground text-center">
            {timer > 0 ? (
              <>
                {"Resend OTP in "}
                {timer}
                {" seconds"}
              </>
            ) : (
              <button className="text-primary font-medium">{"Resend OTP"}</button>
            )}
          </p>

          <Button
            onClick={handleVerify}
            className="w-full h-[52px] text-[15px] font-semibold"
            disabled={otp.some((digit) => digit === "") || loading}
          >
            {loading ? "Verifying..." : "Verify & Continue"}
          </Button>
        </div>
      </div>
    </div>
  )
}

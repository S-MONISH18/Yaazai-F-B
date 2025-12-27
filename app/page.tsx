"use client"

import { useState } from "react"
import { LandingScreen } from "@/components/landing-screen"
import { SignupScreen } from "@/components/signup-screen"
import { LoginScreen } from "@/components/login-screen"
import { AppLayout } from "@/components/app-layout"
import { UserProvider } from "@/lib/user-context"

export default function Page() {
  const [currentScreen, setCurrentScreen] = useState<"landing" | "signup" | "login" | "app">("landing")

  const handleGetStarted = () => {
    setCurrentScreen("signup")
  }

  const handleGoToLogin = () => {
    setCurrentScreen("login")
  }

  const handleSignupComplete = () => {
    setCurrentScreen("app")
  }

  const handleLoginSuccess = () => {
    setCurrentScreen("app")
  }

  const content = (() => {
    if (currentScreen === "landing") {
      return <LandingScreen onGetStarted={handleGetStarted} onLogin={handleGoToLogin} />
    }

    if (currentScreen === "signup") {
      return <SignupScreen onSignupComplete={handleSignupComplete} onBackToLogin={handleGoToLogin} />
    }

    if (currentScreen === "login") {
      return <LoginScreen onLoginSuccess={handleLoginSuccess} onBackToSignup={() => setCurrentScreen("signup")} />
    }

    return <AppLayout />
  })()

  return <UserProvider>{content}</UserProvider>
}


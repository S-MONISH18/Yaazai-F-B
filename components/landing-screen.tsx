"use client"

import { Button } from "@/components/ui/button"
import { Sprout, TrendingUp, Clock, Shield, Users, Package, Phone } from "lucide-react"
import Image from "next/image"

interface LandingScreenProps {
  onGetStarted: () => void
  onLogin: () => void
}

export function LandingScreen({ onGetStarted, onLogin }: LandingScreenProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="flex items-center justify-center px-6 py-16 md:py-24 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="w-full max-w-[1200px]">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-[14px] font-medium">
                <Sprout className="w-4 h-4" />
                {"For Indian Farmers"}
              </div>
              <h1 className="text-[36px] md:text-[48px] font-bold text-foreground leading-tight text-balance">
                {"Sell Your Harvest Directly to Buyers"}
              </h1>
              <p className="text-[18px] text-muted-foreground leading-relaxed max-w-[560px]">
                {
                  "Join thousands of farmers using FarmList to get better prices, sell faster, and grow their business. No middlemen, just direct connections."
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button onClick={onGetStarted} size="lg" className="h-[56px] px-8 text-[16px] font-semibold">
                  {"Get Started Free"}
                </Button>
                <Button
                  onClick={onLogin}
                  variant="outline"
                  size="lg"
                  className="h-[56px] px-8 text-[16px] font-semibold bg-transparent"
                >
                  {"Login"}
                </Button>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex-1 w-full max-w-[500px]">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-muted">
                <Image src="/indian-farmer-with-vegetables-at-market.jpg" alt="Farmer selling products" fill className="object-cover" loading="eager" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="px-6 py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-[32px] md:text-[40px] font-bold text-foreground">{"Why Choose FarmList?"}</h2>
            <p className="text-[16px] text-muted-foreground max-w-[600px] mx-auto">
              {"Built specifically for Indian farmers with features that make selling simple and profitable"}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-[18px] font-semibold text-foreground mb-2">{"Better Prices"}</h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed">
                {"Get fair market prices by connecting directly with buyers. No middlemen taking your profits."}
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-[18px] font-semibold text-foreground mb-2">{"Quick Selling"}</h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed">
                {"List your products in under 60 seconds. Start selling the same day you join."}
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-[18px] font-semibold text-foreground mb-2">{"Safe & Secure"}</h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed">
                {"Your information and payments are protected with bank-level security."}
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-[18px] font-semibold text-foreground mb-2">{"Direct Buyers"}</h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed">
                {"Connect with verified buyers looking for quality produce from local farmers."}
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Package className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-[18px] font-semibold text-foreground mb-2">{"Easy Management"}</h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed">
                {"Track all your products, orders, and payments in one simple dashboard."}
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-[18px] font-semibold text-foreground mb-2">{"24/7 Support"}</h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed">
                {"Get help anytime you need it. Our team speaks your language and understands your needs."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-6 py-16 md:py-24 bg-primary/5">
        <div className="max-w-[800px] mx-auto text-center space-y-6">
          <h2 className="text-[32px] md:text-[40px] font-bold text-foreground text-balance">
            {"Ready to Start Selling?"}
          </h2>
          <p className="text-[18px] text-muted-foreground leading-relaxed">
            {"Join FarmList today and start connecting with buyers. It's free and takes less than 2 minutes."}
          </p>
          <Button onClick={onGetStarted} size="lg" className="h-[56px] px-8 text-[16px] font-semibold">
            {"Create Free Account"}
          </Button>
        </div>
      </div>
    </div>
  )
}

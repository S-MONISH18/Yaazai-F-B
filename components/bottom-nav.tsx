"use client"

import { Home, Package, Receipt, User, Truck } from "lucide-react"

interface BottomNavProps {
  activeTab: "home" | "products" | "transactions" | "profile" | "tracking"
  onTabChange: (tab: "home" | "products" | "transactions" | "profile" | "tracking") => void
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: "home" as const, label: "Home", icon: Home },
    { id: "products" as const, label: "My Products", icon: Package },
    { id: "tracking" as const, label: "Track Driver", icon: Truck },
    { id: "transactions" as const, label: "Transactions", icon: Receipt },
    { id: "profile" as const, label: "Profile", icon: User },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex items-center justify-around h-20">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className="flex flex-col items-center justify-center gap-1 flex-1 h-full transition-colors"
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                <span className={`text-[11px] font-medium ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                  {tab.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

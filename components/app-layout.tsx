"use client"

import { useState } from "react"
import { HomeScreen } from "@/components/home-screen"
import { MyProductsScreen } from "@/components/my-products-screen"
import { TransactionsScreen } from "@/components/transactions-screen"
import { ProfileScreen } from "@/components/profile-screen"
import { TrackingScreen } from "@/components/tracking-screen"
import { BottomNav } from "@/components/bottom-nav"
import { PlaceProductModal } from "@/components/place-product-modal"

interface AppLayoutProps {
  userData?: { name: string; village: string; district: string }
}

export function AppLayout({ userData }: AppLayoutProps) {
  const [activeTab, setActiveTab] = useState<"home" | "products" | "transactions" | "profile" | "tracking">("home")
  const [showPlaceProduct, setShowPlaceProduct] = useState(false)
  const [refreshProducts, setRefreshProducts] = useState(0)

  const handleProductSuccess = () => {
    setRefreshProducts((prev) => prev + 1)
    setActiveTab("products")
  }

  const renderScreen = () => {
    switch (activeTab) {
      case "home":
        return <HomeScreen onPlaceProduct={() => setShowPlaceProduct(true)} />
      case "products":
        return <MyProductsScreen onPlaceProduct={() => setShowPlaceProduct(true)} key={refreshProducts} />
      case "tracking":
        return <TrackingScreen />
      case "transactions":
        return <TransactionsScreen />
      case "profile":
        return <ProfileScreen userData={userData} />
    }
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {renderScreen()}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      {showPlaceProduct && (
        <PlaceProductModal onClose={() => setShowPlaceProduct(false)} onSuccess={handleProductSuccess} />
      )}
    </div>
  )
}

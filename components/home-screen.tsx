"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus, Package, Clock } from "lucide-react"
import { productsAPI, transactionsAPI } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { useUser } from "@/lib/user-context"

interface HomeScreenProps {
  onPlaceProduct: () => void
}

export function HomeScreen({ onPlaceProduct }: HomeScreenProps) {
  const [activeProducts, setActiveProducts] = useState(0)
  const [pendingOrders, setPendingOrders] = useState(0)
  const [recentTransactions, setRecentTransactions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()
  const { user, userPhone } = useUser()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, transactionsData] = await Promise.all([
          productsAPI.getFarmerProducts(userPhone),
          transactionsAPI.getFarmerTransactions(userPhone),
        ])

        const active = productsData.filter((p) => p.status === "active").length
        const pending = transactionsData.filter((t) => t.status === "pending").length

        setActiveProducts(active)
        setPendingOrders(pending)
        setRecentTransactions(transactionsData.slice(0, 2))
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load dashboard data",
          variant: "destructive",
        })
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [toast, userPhone])
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
      <div className="max-w-[420px] md:max-w-[600px] lg:max-w-[800px] mx-auto space-y-6">
        {/* Greeting */}
        <div>
          <h1 className="text-[22px] font-semibold text-foreground">{`Hello, ${user?.name || "Farmer"}`}</h1>
          <p className="text-[15px] text-muted-foreground mt-1">{"Welcome back to FarmList"}</p>
        </div>

        {/* Primary CTA */}
        <Button onClick={onPlaceProduct} className="w-full h-[52px] text-[15px] font-semibold">
          <Plus className="w-5 h-5 mr-2" />
          {"Place Product"}
        </Button>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-5 space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Package className="w-4 h-4" />
              <span className="text-[13px]">{"Active Products"}</span>
            </div>
            <p className="text-[28px] font-semibold text-foreground">{loading ? "-" : activeProducts}</p>
          </Card>

          <Card className="p-5 space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span className="text-[13px]">{"Pending Orders"}</span>
            </div>
            <p className="text-[28px] font-semibold text-foreground">{loading ? "-" : pendingOrders}</p>
          </Card>
        </div>

        {/* Recent Transactions */}
        <div className="space-y-4">
          <h2 className="text-[18px] font-semibold text-foreground">{"Recent Transactions"}</h2>
          {loading ? (
            <Card className="p-4 text-center">
              <div className="inline-block">
                <div className="w-6 h-6 border-3 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
              <p className="text-muted-foreground mt-2 text-[13px]">Loading transactions...</p>
            </Card>
          ) : recentTransactions.length === 0 ? (
            <Card className="p-4 text-center text-muted-foreground">
              <p>No transactions yet</p>
            </Card>
          ) : (
            recentTransactions.map((transaction) => (
              <Card
                key={transaction.id}
                className="p-4 space-y-3 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[15px] font-medium text-foreground">{transaction.productName}</p>
                    <p className="text-[13px] text-muted-foreground mt-0.5">
                      {transaction.quantity} {transaction.unit}
                    </p>
                    <p className="text-[12px] text-muted-foreground/70 mt-1">
                      {new Date(transaction.createdAt).toLocaleDateString("en-IN", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[15px] font-semibold text-foreground">{"₹" + transaction.amount}</p>
                    <span
                      className={`inline-block mt-1 px-2 py-0.5 text-[12px] font-medium rounded ${
                        transaction.status === "paid"
                          ? "bg-success/10 text-success"
                          : transaction.status === "confirmed"
                            ? "bg-blue-500/10 text-blue-600"
                            : "bg-yellow-500/10 text-yellow-600"
                      }`}
                    >
                      {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                    </span>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

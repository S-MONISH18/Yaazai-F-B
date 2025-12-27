"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { transactionsAPI } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { useUser } from "@/lib/user-context"

interface Transaction {
  id: string
  productName: string
  quantity: number
  unit: string
  amount: number
  status: string
  createdAt: string
}

export function TransactionsScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()
  const { userPhone } = useUser()

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await transactionsAPI.getFarmerTransactions(userPhone)
        setTransactions(data)
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load transactions",
          variant: "destructive",
        })
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchTransactions()
  }, [toast, userPhone])

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
      <div className="max-w-[420px] md:max-w-[600px] lg:max-w-[800px] mx-auto space-y-6">
        {/* Header */}
        <h1 className="text-[22px] font-semibold text-foreground">{"Transactions"}</h1>

        {/* Transactions List */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-3">
              <div className="inline-block">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
              <p className="text-muted-foreground">Loading transactions...</p>
            </div>
          </div>
        ) : transactions.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">{"No transactions yet"}</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {transactions.map((transaction) => (
              <Card key={transaction.id} className="p-4 space-y-3 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[15px] font-medium text-foreground">{transaction.productName}</p>
                    <p className="text-[13px] text-muted-foreground mt-0.5">
                      {transaction.quantity} {transaction.unit}
                    </p>
                    <p className="text-[13px] text-muted-foreground mt-1">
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
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

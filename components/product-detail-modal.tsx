"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { X, Copy, Share2, Heart } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

interface Product {
  id: string
  farmerPhone?: string
  name: string
  quantity: number
  unit: string
  price: number
  status: "active" | "sold"
  image: string
  upiLink?: string
  createdAt?: string
}

interface ProductDetailModalProps {
  product: Product | null
  onClose: () => void
  onMarkAsSold?: (productId: string) => void
}

export function ProductDetailModal({ product, onClose, onMarkAsSold }: ProductDetailModalProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const { toast } = useToast()

  if (!product) return null

  const totalAmount = product.quantity * product.price
  const pricePerUnit = product.price

  const handleCopyUPI = () => {
    if (!product.upiLink) {
      toast({
        title: "No UPI Link",
        description: "This product doesn't have a UPI payment link",
        variant: "destructive",
      })
      return
    }

    navigator.clipboard.writeText(product.upiLink)
    toast({
      title: "Copied!",
      description: "UPI link copied to clipboard",
    })
  }

  const handleOpenUPI = () => {
    if (!product.upiLink) {
      toast({
        title: "No UPI Link",
        description: "This product doesn't have a UPI payment link",
        variant: "destructive",
      })
      return
    }

    window.location.href = product.upiLink
  }

  const handleShare = () => {
    const shareText = `Check out this ${product.name}! ${product.quantity}${product.unit} at ₹${product.price}/${product.unit}. Total: ₹${totalAmount}`
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: shareText,
      })
    } else {
      navigator.clipboard.writeText(shareText)
      toast({
        title: "Copied!",
        description: "Product details copied to clipboard",
      })
    }
  }

  const handleAddToFavorite = () => {
    setIsFavorite(!isFavorite)
    toast({
      title: isFavorite ? "Removed" : "Added",
      description: `Product ${isFavorite ? "removed from" : "added to"} favorites`,
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <div className="bg-background w-full sm:max-w-[500px] sm:rounded-2xl rounded-t-2xl max-h-[90vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="sticky top-0 bg-background border-b border-border px-6 py-4 flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-foreground">{"Product Details"}</h2>
          <button onClick={onClose} className="p-2 -mr-2 hover:bg-muted rounded-lg transition-colors">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Product Image */}
          <div className="w-full h-64 rounded-xl overflow-hidden bg-muted">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              width={500}
              height={256}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = "/placeholder.svg"
              }}
            />
          </div>

          {/* Product Info */}
          <div className="space-y-4">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <h1 className="text-[24px] font-bold text-foreground">{product.name}</h1>
                  <div className="flex items-center gap-2 mt-2">
                    <span
                      className={`px-3 py-1 text-[12px] font-semibold rounded-full ${
                        product.status === "active"
                          ? "bg-success/10 text-success"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {product.status === "active" ? "Available" : "Sold Out"}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleAddToFavorite}
                  className={`p-2 rounded-lg transition-colors ${
                    isFavorite ? "bg-red-500/10 text-red-600" : "bg-muted text-muted-foreground hover:bg-red-500/10"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
                </button>
              </div>
            </div>

            {/* Price Section */}
            <Card className="p-4 bg-muted/50 space-y-3">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-[12px] text-muted-foreground font-medium">{"Price per " + product.unit}</p>
                  <p className="text-[18px] font-bold text-foreground mt-1">{"₹" + product.price}</p>
                </div>
                <div>
                  <p className="text-[12px] text-muted-foreground font-medium">{"Available Quantity"}</p>
                  <p className="text-[18px] font-bold text-foreground mt-1">
                    {product.quantity} {product.unit}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-muted-foreground font-medium">{"Total Value"}</p>
                  <p className="text-[18px] font-bold text-success mt-1">{"₹" + totalAmount}</p>
                </div>
              </div>
            </Card>

            {/* Description */}
            <div className="space-y-2">
              <h3 className="text-[15px] font-semibold text-foreground">{"About this product"}</h3>
              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <p className="text-[14px] text-foreground leading-relaxed">
                  {`Fresh and premium quality ${product.name} sourced directly from our farm. `}
                  {`Available in quantity of ${product.quantity} ${product.unit} at an affordable price of ₹${product.price} per ${product.unit}.`}
                </p>
                <p className="text-[13px] text-muted-foreground">
                  {"Last updated: " +
                    (product.createdAt
                      ? new Date(product.createdAt).toLocaleDateString("en-IN")
                      : new Date().toLocaleDateString("en-IN"))}
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-2">
              <h3 className="text-[15px] font-semibold text-foreground">{"Key Details"}</h3>
              <div className="grid grid-cols-2 gap-3">
                <Card className="p-3">
                  <p className="text-[12px] text-muted-foreground">{"Product Type"}</p>
                  <p className="text-[14px] font-semibold text-foreground mt-1">{product.name}</p>
                </Card>
                <Card className="p-3">
                  <p className="text-[12px] text-muted-foreground">{"Unit"}</p>
                  <p className="text-[14px] font-semibold text-foreground mt-1">{product.unit}</p>
                </Card>
                <Card className="p-3">
                  <p className="text-[12px] text-muted-foreground">{"Quantity"}</p>
                  <p className="text-[14px] font-semibold text-foreground mt-1">{product.quantity}</p>
                </Card>
                <Card className="p-3">
                  <p className="text-[12px] text-muted-foreground">{"Status"}</p>
                  <p className={`text-[14px] font-semibold mt-1 ${product.status === "active" ? "text-success" : "text-muted-foreground"}`}>
                    {product.status === "active" ? "Active" : "Sold"}
                  </p>
                </Card>
              </div>
            </div>

            {/* Quality Assurance */}
            <div className="space-y-2">
              <h3 className="text-[15px] font-semibold text-foreground">{"Quality Assurance"}</h3>
              <div className="space-y-2 text-[13px] text-muted-foreground">
                <p>✓ Fresh produce from verified farm</p>
                <p>✓ Quality checked before listing</p>
                <p>✓ Direct from farmer to buyer</p>
                <p>✓ Competitive pricing guaranteed</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-4">
            {product.upiLink && product.status === "active" && (
              <Button onClick={handleOpenUPI} className="w-full h-[48px] text-[15px] font-semibold">
                {"Pay Now via UPI"}
              </Button>
            )}

            {product.status === "sold" && (
              <Card className="p-4 bg-muted/50 text-center">
                <p className="text-[14px] text-muted-foreground font-medium">{"This product is currently sold out"}</p>
              </Card>
            )}

            <div className="grid grid-cols-2 gap-3">
              {product.upiLink && (
                <Button variant="outline" onClick={handleCopyUPI} className="h-[44px] bg-transparent">
                  <Copy className="w-4 h-4 mr-2" />
                  {"Copy UPI"}
                </Button>
              )}
              <Button
                variant="outline"
                onClick={handleShare}
                className={`h-[44px] bg-transparent ${product.upiLink ? "" : "col-span-2"}`}
              >
                <Share2 className="w-4 h-4 mr-2" />
                {"Share"}
              </Button>
            </div>

            {product.status === "active" && onMarkAsSold && (
              <Button
                variant="outline"
                onClick={() => onMarkAsSold(product.id)}
                className="w-full h-[48px] text-[15px] font-semibold bg-transparent"
              >
                {"Mark as Sold"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

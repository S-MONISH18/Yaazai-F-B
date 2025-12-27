"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { X, ImagePlus } from "lucide-react"
import Image from "next/image"
import { productsAPI } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { useUser } from "@/lib/user-context"

interface PlaceProductModalProps {
  onClose: () => void
  onSuccess?: () => void
}

export function PlaceProductModal({ onClose, onSuccess }: PlaceProductModalProps) {
  const [productName, setProductName] = useState("")
  const [quantity, setQuantity] = useState("")
  const [unit, setUnit] = useState("kg")
  const [price, setPrice] = useState("")
  const [upiLink, setUpiLink] = useState("")
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [agreeToTerms, setAgreeToTerms] = useState(false)
  const [vehicleType, setVehicleType] = useState("truck")
  const [weight, setWeight] = useState("")
  const { toast } = useToast()
  const { userPhone } = useUser()

  const total = quantity && price ? Number(quantity) * Number(price) : 0

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handlePublish = async () => {
    if (!productName || !quantity || !price) {
      toast({
        title: "Error",
        description: "Please fill all required fields",
        variant: "destructive",
      })
      return
    }

    if (!agreeToTerms) {
      toast({
        title: "Error",
        description: "Please agree to the terms and conditions",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    try {
      await productsAPI.createProduct(
        userPhone,
        productName,
        Number(quantity),
        unit,
        Number(price),
        imagePreview || undefined,
        upiLink || undefined
      )

      toast({
        title: "Success",
        description: "Product published successfully!",
      })

      onSuccess?.()
      onClose()
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to publish product",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <div className="bg-background w-full sm:max-w-[420px] sm:rounded-2xl rounded-t-2xl max-h-[90vh] overflow-y-auto animate-slide-up">
        <div className="sticky top-0 bg-background border-b border-border px-6 py-4 flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-foreground">{"Place Product"}</h2>
          <button onClick={onClose} className="p-2 -mr-2 hover:bg-muted rounded-lg transition-colors">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-[13px] font-medium text-muted-foreground">{"Product Image"}</label>
            <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
              {imagePreview ? (
                <div className="relative w-full h-full">
                  <Image
                    src={imagePreview || "/placeholder.svg"}
                    alt="Product preview"
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <ImagePlus className="w-10 h-10 text-muted-foreground" />
                  <p className="text-[13px] text-muted-foreground">{"Tap to upload product image"}</p>
                </div>
              )}
              <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
            </label>
          </div>

          <div className="space-y-2">
            <label className="text-[13px] font-medium text-muted-foreground">{"Product Name"}</label>
            <Input
              placeholder="e.g. Fresh Tomatoes"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="h-[48px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <label className="text-[13px] font-medium text-muted-foreground">{"Quantity"}</label>
              <Input
                type="number"
                placeholder="0"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="h-[48px]"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[13px] font-medium text-muted-foreground">{"Unit"}</label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full h-[48px] px-3 rounded-lg border border-input bg-background text-[15px] focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="kg">{"kg"}</option>
                <option value="quintal">{"quintal"}</option>
                <option value="piece">{"piece"}</option>
                <option value="bunch">{"bunch"}</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <label className="text-[13px] font-medium text-muted-foreground">{"Weight (kg)"}</label>
              <Input
                type="number"
                placeholder="0"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="h-[48px]"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[13px] font-medium text-muted-foreground">{"Vehicle Type"}</label>
              <select
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                className="w-full h-[48px] px-3 rounded-lg border border-input bg-background text-[15px] focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="truck">{"Truck"}</option>
                <option value="auto">{"Auto"}</option>
                <option value="car">{"Car"}</option>
                <option value="bike">{"Bike"}</option>
                <option value="tractor">{"Tractor"}</option>
                <option value="cart">{"Cart"}</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[13px] font-medium text-muted-foreground">
              {"Price per "}
              {unit}
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{"₹"}</span>
              <Input
                type="number"
                placeholder="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="h-[48px] pl-7"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[13px] font-medium text-muted-foreground">{"UPI Payment Link (Optional)"}</label>
            <Input
              type="text"
              placeholder="upi://pay?pa=yourname@bank"
              value={upiLink}
              onChange={(e) => setUpiLink(e.target.value)}
              className="h-[48px]"
            />
            <p className="text-[12px] text-muted-foreground">
              {"e.g. upi://pay?pa=farmer@okaxis or upi://pay?pa=9999999999@paytm"}
            </p>
          </div>

          {total > 0 && (
            <Card className="p-4 bg-muted/50">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-muted-foreground">{"Total Amount"}</span>
                <span className="text-[24px] font-bold text-foreground">
                  {"₹"}
                  {total.toLocaleString()}
                </span>
              </div>
            </Card>
          )}

          {/* Terms and Conditions */}
          <div className="space-y-3 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
            <h3 className="text-[13px] font-semibold text-foreground">{"Terms & Conditions"}</h3>
            <div className="space-y-2 text-[12px] text-muted-foreground leading-relaxed">
              <p>
                <span className="font-medium text-foreground">{"⚠️ Product Quality Policy:"}</span>
              </p>
              <p>
                {
                  "If the product is damaged or in a NOT USABLE stage, the amount should be returned by the farmer to Yaazai within 7 days of purchase."
                }
              </p>
              <p>
                {
                  "Farmer is responsible for ensuring product quality and proper packaging before listing on Yaazai platform."
                }
              </p>
            </div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreeToTerms}
                onChange={(e) => setAgreeToTerms(e.target.checked)}
                className="w-4 h-4 rounded border border-input mt-1 cursor-pointer"
              />
              <span className="text-[12px] text-muted-foreground">
                {"I agree to the terms and conditions and accept responsibility for product quality"}
              </span>
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1 h-[52px] text-[15px] font-semibold bg-transparent"
              disabled={loading}
            >
              {"Cancel"}
            </Button>
            <Button
              onClick={handlePublish}
              disabled={!productName || !quantity || !price || !agreeToTerms || loading}
              className="flex-1 h-[52px] text-[15px] font-semibold"
            >
              {loading ? "Publishing..." : "Publish"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

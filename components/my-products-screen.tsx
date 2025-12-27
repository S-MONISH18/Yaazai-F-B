"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus, MoreVertical, Edit, Trash2, Check, Truck, Phone, MapPin, Copy, Package } from "lucide-react"
import Image from "next/image"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { productsAPI, transactionsAPI } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { ProductDetailModal } from "@/components/product-detail-modal"
import { useUser } from "@/lib/user-context"

interface MyProductsScreenProps {
  onPlaceProduct: () => void
}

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
}

interface DriverInfo {
  name: string
  phone: string
  location: string
  vehicleNumber: string
  estimatedTime: string
}

export function MyProductsScreen({ onPlaceProduct }: MyProductsScreenProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [showDriverModal, setShowDriverModal] = useState(false)
  const [selectedDriver, setSelectedDriver] = useState<DriverInfo | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const { toast } = useToast()
  const { userPhone } = useUser()

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productsAPI.getFarmerProducts(userPhone)
        setProducts(data)
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load products",
          variant: "destructive",
        })
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [toast, userPhone])

  const handleEditProduct = (productId: string) => {
    toast({
      title: "Coming Soon",
      description: "Edit functionality will be available soon",
    })
  }

  const handleToggleStatus = async (productId: string) => {
    try {
      const product = products.find((p) => p.id === productId)
      if (!product) return

      const newStatus = product.status === "active" ? "sold" : "active"

      // Update product status
      await productsAPI.toggleProductStatus(productId, newStatus)

      // If marking as sold, create a transaction record
      if (newStatus === "sold" && product.status === "active") {
        await transactionsAPI.createTransaction(
          product.farmerPhone || "9999999999",
          product.name,
          product.quantity,
          product.quantity * product.price,
          product.unit,
          "Manual",
          "Direct Sale"
        )
        toast({
          title: "Success",
          description: "Product marked as sold and transaction recorded",
        })
      } else {
        toast({
          title: "Success",
          description: "Product status updated",
        })
      }

      setProducts((prev) =>
        prev.map((p) =>
          p.id === productId ? { ...p, status: newStatus } : p,
        ),
      )
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update product status",
        variant: "destructive",
      })
    }
  }

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return

    try {
      await productsAPI.deleteProduct(productId)
      setProducts((prev) => prev.filter((p) => p.id !== productId))
      toast({
        title: "Success",
        description: "Product deleted successfully",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete product",
        variant: "destructive",
      })
    }
  }

  const handleTrackDriver = (productId: string) => {
    // Mock driver data - in production this would come from an API
    const mockDrivers: Record<string, DriverInfo> = {
      "1": {
        name: "Rajesh Kumar",
        phone: "+91 98765 43210",
        location: "Near Market Square, 2.5 km away",
        vehicleNumber: "MH 02 AB 1234",
        estimatedTime: "15 minutes",
      },
      "2": {
        name: "Amit Sharma",
        phone: "+91 87654 32109",
        location: "Main Road Junction, 1.8 km away",
        vehicleNumber: "MH 12 CD 5678",
        estimatedTime: "10 minutes",
      },
      "3": {
        name: "Suresh Patel",
        phone: "+91 76543 21098",
        location: "Highway Exit, 4.2 km away",
        vehicleNumber: "GJ 05 EF 9012",
        estimatedTime: "25 minutes",
      },
    }

    const driver = mockDrivers[productId] || {
      name: "Driver Not Assigned",
      phone: "N/A",
      location: "Waiting for pickup",
      vehicleNumber: "N/A",
      estimatedTime: "Pending",
    }

    setSelectedDriver(driver)
    setShowDriverModal(true)
  }

  const handleCopyUPI = (upiLink: string | undefined) => {
    if (!upiLink) {
      toast({
        title: "No UPI Link",
        description: "This product doesn't have a UPI payment link",
        variant: "destructive",
      })
      return
    }

    navigator.clipboard.writeText(upiLink)
    toast({
      title: "Copied!",
      description: "UPI link copied to clipboard",
    })
  }

  const handleOpenUPI = (upiLink: string | undefined) => {
    if (!upiLink) {
      toast({
        title: "No UPI Link",
        description: "This product doesn't have a UPI payment link",
        variant: "destructive",
      })
      return
    }

    window.location.href = upiLink
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
      <div className="max-w-[420px] md:max-w-none mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-[22px] font-semibold text-foreground">{"My Products"}</h1>
          <Button onClick={onPlaceProduct} size="sm" className="h-[44px] px-4">
            <Plus className="w-4 h-4 mr-2" />
            {"Add"}
          </Button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-3">
              <div className="inline-block">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
              <p className="text-muted-foreground">Loading products...</p>
            </div>
          </div>
        ) : products.length === 0 ? (
          <Card className="p-8 text-center">
            <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground mb-4">{"No products yet"}</p>
            <Button onClick={onPlaceProduct}>
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Product
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => (
              <Card
                key={product.id}
                onClick={() => {
                  setSelectedProduct(product)
                  setShowDetailModal(true)
                }}
                className="p-4 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-muted">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder.svg"
                      }}
                    />
                  </div>
                  <div className="flex-1 flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-[15px] font-medium text-foreground">{product.name}</p>
                        <span
                          className={`px-2 py-0.5 text-[12px] font-medium rounded ${
                            product.status === "active"
                              ? "bg-success/10 text-success"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {product.status === "active" ? "Active" : "Sold"}
                        </span>
                      </div>
                      <p className="text-[13px] text-muted-foreground mt-1">
                        {product.quantity} {product.unit} × ₹{product.price}/{product.unit}
                      </p>
                      <p className="text-[15px] font-semibold text-foreground mt-2">
                        {"₹"}
                        {product.quantity * product.price}
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                        <button className="p-2 -mr-2 hover:bg-muted rounded-lg transition-colors">
                          <MoreVertical className="w-4 h-4 text-muted-foreground" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-[160px]">
                        <DropdownMenuItem onClick={() => handleEditProduct(product.id)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        {product.upiLink && (
                          <>
                            <DropdownMenuItem onClick={() => handleOpenUPI(product.upiLink)}>
                              <Copy className="w-4 h-4 mr-2" />
                              Pay via UPI
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                          </>
                        )}
                        <DropdownMenuItem onClick={() => handleToggleStatus(product.id)}>
                          <Check className="w-4 h-4 mr-2" />
                          {product.status === "active" ? "Mark as Sold" : "Mark as Active"}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleTrackDriver(product.id)}>
                          <Truck className="w-4 h-4 mr-2" />
                          Track Driver
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => handleDeleteProduct(product.id)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Dialog open={showDriverModal} onOpenChange={setShowDriverModal}>
        <DialogContent className="max-w-[380px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Truck className="w-5 h-5" />
              Driver Tracking
            </DialogTitle>
            <DialogDescription>Live location and contact details of your delivery driver</DialogDescription>
          </DialogHeader>

          {selectedDriver && (
            <div className="space-y-4 pt-2">
              <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                <div>
                  <p className="text-[13px] text-muted-foreground mb-1">Driver Name</p>
                  <p className="text-[15px] font-semibold text-foreground">{selectedDriver.name}</p>
                </div>

                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="text-[13px] text-muted-foreground mb-0.5">Phone Number</p>
                    <a
                      href={`tel:${selectedDriver.phone}`}
                      className="text-[15px] font-medium text-primary hover:underline"
                    >
                      {selectedDriver.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="text-[13px] text-muted-foreground mb-0.5">Current Location</p>
                    <p className="text-[15px] font-medium text-foreground">{selectedDriver.location}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[13px] text-muted-foreground">Vehicle Number</p>
                      <p className="text-[15px] font-semibold text-foreground">{selectedDriver.vehicleNumber}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[13px] text-muted-foreground">ETA</p>
                      <p className="text-[15px] font-semibold text-success">{selectedDriver.estimatedTime}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 h-[44px] bg-transparent"
                  onClick={() => {
                    window.open(`tel:${selectedDriver.phone}`)
                  }}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Driver
                </Button>
                <Button
                  className="flex-1 h-[44px]"
                  onClick={() => {
                    alert("Opening map view... (Integration with Google Maps/other mapping service)")
                  }}
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  View on Map
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => {
          setShowDetailModal(false)
          setSelectedProduct(null)
        }}
        onMarkAsSold={handleToggleStatus}
      />
    </div>
  )
}


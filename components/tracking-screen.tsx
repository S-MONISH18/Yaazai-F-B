"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Truck, Phone, MapPin, Package, Clock } from "lucide-react"

interface Delivery {
  id: number
  productName: string
  driverName: string
  driverPhone: string
  location: string
  vehicleNumber: string
  estimatedTime: string
  status: "in-transit" | "arriving" | "delivered"
}

export function TrackingScreen() {
  const [deliveries] = useState<Delivery[]>([
    {
      id: 1,
      productName: "Fresh Tomatoes (50 kg)",
      driverName: "Rajesh Kumar",
      driverPhone: "+91 98765 43210",
      location: "Near Market Square, 2.5 km away",
      vehicleNumber: "MH 02 AB 1234",
      estimatedTime: "15 minutes",
      status: "in-transit",
    },
    {
      id: 2,
      productName: "Organic Spinach (20 bunch)",
      driverName: "Amit Sharma",
      driverPhone: "+91 87654 32109",
      location: "Main Road Junction, 1.8 km away",
      vehicleNumber: "MH 12 CD 5678",
      estimatedTime: "10 minutes",
      status: "arriving",
    },
    {
      id: 3,
      productName: "Green Chilies (10 kg)",
      driverName: "Suresh Patel",
      driverPhone: "+91 76543 21098",
      location: "Delivered",
      vehicleNumber: "GJ 05 EF 9012",
      estimatedTime: "Completed",
      status: "delivered",
    },
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in-transit":
        return "bg-blue-500/10 text-blue-600"
      case "arriving":
        return "bg-amber-500/10 text-amber-600"
      case "delivered":
        return "bg-success/10 text-success"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "in-transit":
        return "In Transit"
      case "arriving":
        return "Arriving Soon"
      case "delivered":
        return "Delivered"
      default:
        return status
    }
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
      <div className="max-w-[420px] md:max-w-none mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-[22px] font-semibold text-foreground">Track Deliveries</h1>
          <div className="flex items-center gap-2 px-3 py-2 bg-muted rounded-lg">
            <Truck className="w-4 h-4 text-primary" />
            <span className="text-[13px] font-medium text-foreground">{deliveries.length} Active</span>
          </div>
        </div>

        <div className="space-y-4">
          {deliveries.map((delivery) => (
            <Card key={delivery.id} className="p-5">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Package className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[15px] font-semibold text-foreground">{delivery.productName}</p>
                      <p className="text-[13px] text-muted-foreground mt-0.5">Order #{delivery.id}</p>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 text-[12px] font-medium rounded-full ${getStatusColor(delivery.status)}`}
                  >
                    {getStatusLabel(delivery.status)}
                  </span>
                </div>

                <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[13px] text-muted-foreground mb-0.5">Driver</p>
                      <p className="text-[15px] font-semibold text-foreground">{delivery.driverName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[13px] text-muted-foreground mb-0.5">Vehicle</p>
                      <p className="text-[15px] font-semibold text-foreground">{delivery.vehicleNumber}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 pt-2 border-t border-border">
                    <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                    <div className="flex-1">
                      <p className="text-[13px] text-muted-foreground mb-0.5">Current Location</p>
                      <p className="text-[14px] font-medium text-foreground">{delivery.location}</p>
                    </div>
                  </div>

                  {delivery.status !== "delivered" && (
                    <div className="flex items-center gap-2 pt-2 border-t border-border">
                      <Clock className="w-4 h-4 text-success shrink-0" />
                      <p className="text-[14px] font-medium text-success">ETA: {delivery.estimatedTime}</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1 h-[44px] bg-transparent"
                    onClick={() => window.open(`tel:${delivery.driverPhone}`)}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call Driver
                  </Button>
                  <Button
                    className="flex-1 h-[44px]"
                    onClick={() => alert("Opening map view... (Integration with Google Maps/other mapping service)")}
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    View on Map
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

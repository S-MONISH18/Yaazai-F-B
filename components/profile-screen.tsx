"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { User, Phone, MapPin, CreditCard, LogOut } from "lucide-react"

interface ProfileScreenProps {
  userData?: {
    name: string
    phone: string
    location?: string
    upiDetails?: string
  }
}

export function ProfileScreen({ userData }: ProfileScreenProps) {
  const handleLogout = () => {
    console.log("[v0] User logged out")
    window.location.reload()
  }

  const handleSave = () => {
    console.log("[v0] Profile saved")
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
      <div className="max-w-[420px] md:max-w-[600px] mx-auto space-y-6">
        <h1 className="text-[22px] font-semibold text-foreground">{"Profile"}</h1>

        <Card className="p-5 space-y-4">
          <div className="space-y-2">
            <label className="text-[13px] font-medium text-muted-foreground flex items-center gap-2">
              <User className="w-4 h-4" />
              {"Farmer Name"}
            </label>
            <Input defaultValue={userData?.name || "Rajesh Kumar"} className="h-[48px]" />
          </div>

          <div className="space-y-2">
            <label className="text-[13px] font-medium text-muted-foreground flex items-center gap-2">
              <Phone className="w-4 h-4" />
              {"Phone Number"}
            </label>
            <Input defaultValue={userData?.phone || "+91 9876543210"} disabled className="h-[48px] bg-muted" />
          </div>

          <div className="space-y-2">
            <label className="text-[13px] font-medium text-muted-foreground flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {"Farm Location (Optional)"}
            </label>
            <Input placeholder="Enter your farm location" defaultValue={userData?.location} className="h-[48px]" />
          </div>

          <div className="space-y-2">
            <label className="text-[13px] font-medium text-muted-foreground flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              {"UPI / Bank Details"}
            </label>
            <Input
              placeholder="Enter UPI ID or Bank Details"
              defaultValue={userData?.upiDetails}
              className="h-[48px]"
            />
          </div>
        </Card>

        <div className="space-y-3">
          <Button onClick={handleSave} className="w-full h-[52px] text-[15px] font-semibold">
            {"Save Changes"}
          </Button>

          <Button variant="outline" className="w-full h-[52px] text-[15px] font-semibold bg-transparent">
            {"View Payouts"}
          </Button>

          <Button
            onClick={handleLogout}
            variant="ghost"
            className="w-full h-[52px] text-[15px] font-semibold text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            <LogOut className="w-4 h-4 mr-2" />
            {"Logout"}
          </Button>
        </div>
      </div>
    </div>
  )
}

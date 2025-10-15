"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { MapPin, Package } from "lucide-react"

interface StockLocation {
  id: number
  code: string
  name: string
  site_name: string
  part_count: number
  total_value: number
}

export function StockLocations() {
  const [locations, setLocations] = useState<StockLocation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/inventory/locations")
      .then((res) => res.json())
      .then((data) => {
        setLocations(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching locations:", error)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="p-6">
            <div className="h-24 animate-pulse rounded bg-muted" />
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {locations.map((location) => (
        <Card key={location.id} className="p-6 hover:bg-accent transition-colors cursor-pointer">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{location.name}</h3>
                <p className="text-sm text-muted-foreground font-mono">{location.code}</p>
                {location.site_name && <p className="text-xs text-muted-foreground mt-1">{location.site_name}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center gap-1 text-muted-foreground mb-1">
                  <Package className="h-3.5 w-3.5" />
                  <span className="text-xs">Parts</span>
                </div>
                <p className="text-2xl font-bold">{location.part_count}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Total Value</p>
                <p className="text-2xl font-bold">${location.total_value.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

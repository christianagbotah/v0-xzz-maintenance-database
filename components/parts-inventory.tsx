"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { PartDetailDialog } from "@/components/part-detail-dialog"
import { Package, AlertTriangle, TrendingDown, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"

interface Part {
  id: number
  part_no: string
  name: string
  spec: string
  uom: string
  total_on_hand: number
  min_qty: number
  max_qty: number
  is_active: boolean
  locations: Array<{
    location_code: string
    location_name: string
    qty_on_hand: number
  }>
}

interface PartsInventoryProps {
  searchQuery: string
}

export function PartsInventory({ searchQuery }: PartsInventoryProps) {
  const [parts, setParts] = useState<Part[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPart, setSelectedPart] = useState<number | null>(null)

  useEffect(() => {
    fetch("/api/inventory/parts")
      .then((res) => res.json())
      .then((data) => {
        setParts(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching parts:", error)
        setLoading(false)
      })
  }, [])

  const getStockStatus = (onHand: number, min: number, max: number) => {
    if (onHand < min) return { status: "low", color: "text-red-500", icon: AlertTriangle }
    if (onHand > max) return { status: "high", color: "text-warning", icon: TrendingUp }
    return { status: "normal", color: "text-success", icon: TrendingDown }
  }

  const getStockPercentage = (onHand: number, min: number, max: number) => {
    if (max === 0) return 0
    return Math.min((onHand / max) * 100, 100)
  }

  if (loading) {
    return (
      <Card className="p-6">
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-24 animate-pulse rounded bg-muted" />
          ))}
        </div>
      </Card>
    )
  }

  const filteredParts = parts.filter(
    (part) =>
      part.part_no.toLowerCase().includes(searchQuery.toLowerCase()) ||
      part.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredParts.map((part) => {
          const stockStatus = getStockStatus(part.total_on_hand, part.min_qty, part.max_qty)
          const stockPercentage = getStockPercentage(part.total_on_hand, part.min_qty, part.max_qty)

          return (
            <Card
              key={part.id}
              className="p-4 cursor-pointer hover:bg-accent transition-colors"
              onClick={() => setSelectedPart(part.id)}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-2">
                    <Package className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h3 className="font-semibold">{part.name}</h3>
                      <p className="text-sm text-muted-foreground font-mono">{part.part_no}</p>
                    </div>
                  </div>
                  {!part.is_active && <Badge variant="secondary">Inactive</Badge>}
                </div>

                {part.spec && <p className="text-sm text-muted-foreground line-clamp-2">{part.spec}</p>}

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Stock Level</span>
                    <div className="flex items-center gap-2">
                      <stockStatus.icon className={cn("h-4 w-4", stockStatus.color)} />
                      <span className="font-medium">
                        {part.total_on_hand} {part.uom}
                      </span>
                    </div>
                  </div>

                  <Progress value={stockPercentage} className="h-2" />

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      Min: {part.min_qty} {part.uom}
                    </span>
                    <span>
                      Max: {part.max_qty} {part.uom}
                    </span>
                  </div>
                </div>

                {part.locations.length > 0 && (
                  <div className="pt-2 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-1">Locations:</p>
                    <div className="flex flex-wrap gap-1">
                      {part.locations.map((loc, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {loc.location_code}: {loc.qty_on_hand}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          )
        })}
      </div>

      {filteredParts.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No parts found</p>
        </Card>
      )}

      {selectedPart && (
        <PartDetailDialog
          partId={selectedPart}
          open={!!selectedPart}
          onOpenChange={(open) => !open && setSelectedPart(null)}
        />
      )}
    </>
  )
}

"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Package, MapPin, History, FileText } from "lucide-react"

interface PartDetailDialogProps {
  partId: number
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PartDetailDialog({ partId, open, onOpenChange }: PartDetailDialogProps) {
  const [part, setPart] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (open && partId) {
      fetch(`/api/inventory/parts/${partId}`)
        .then((res) => res.json())
        .then((data) => {
          setPart(data)
          setLoading(false)
        })
        .catch((error) => {
          console.error("Error fetching part details:", error)
          setLoading(false)
        })
    }
  }, [partId, open])

  if (loading || !part) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <div className="space-y-4">
            <div className="h-8 w-48 animate-pulse rounded bg-muted" />
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Package className="h-6 w-6 text-primary" />
              <DialogTitle>{part.name}</DialogTitle>
              {!part.is_active && <Badge variant="secondary">Inactive</Badge>}
            </div>
            <p className="text-sm text-muted-foreground font-mono">{part.part_no}</p>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Overview */}
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <p className="text-sm text-muted-foreground">Total On Hand</p>
              <p className="text-2xl font-bold">
                {part.total_on_hand} {part.uom}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Min / Max</p>
              <p className="text-2xl font-bold">
                {part.min_qty} / {part.max_qty}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Unit of Measure</p>
              <p className="text-2xl font-bold">{part.uom}</p>
            </div>
          </div>

          {part.spec && (
            <div>
              <h4 className="text-sm font-medium mb-2">Specification</h4>
              <p className="text-sm text-muted-foreground">{part.spec}</p>
            </div>
          )}

          {/* Tabs */}
          <Tabs defaultValue="locations" className="space-y-4">
            <TabsList>
              <TabsTrigger value="locations">Stock Locations</TabsTrigger>
              <TabsTrigger value="usage">Usage History</TabsTrigger>
              <TabsTrigger value="bom">Used In (BOM)</TabsTrigger>
            </TabsList>

            <TabsContent value="locations">
              <div className="space-y-2">
                {part.lots && part.lots.length > 0 ? (
                  part.lots.map((lot: any) => (
                    <Card key={lot.id} className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                          <div>
                            <h4 className="font-medium">{lot.location_name}</h4>
                            <p className="text-sm text-muted-foreground">{lot.location_code}</p>
                            {lot.lot_no && <p className="text-xs text-muted-foreground mt-1">Lot: {lot.lot_no}</p>}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold">
                            {lot.qty_on_hand} {part.uom}
                          </p>
                          {lot.unit_cost && (
                            <p className="text-sm text-muted-foreground">
                              ${lot.unit_cost.toFixed(2)} / {part.uom}
                            </p>
                          )}
                        </div>
                      </div>
                      {lot.supplier_name && (
                        <div className="mt-3 pt-3 border-t border-border">
                          <p className="text-xs text-muted-foreground">
                            Supplier: {lot.supplier_name}
                            {lot.warranty_expiry &&
                              ` • Warranty: ${new Date(lot.warranty_expiry).toLocaleDateString()}`}
                          </p>
                        </div>
                      )}
                    </Card>
                  ))
                ) : (
                  <Card className="p-6 text-center">
                    <p className="text-muted-foreground">No stock available</p>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="usage">
              <Card className="p-4">
                {part.recent_transactions && part.recent_transactions.length > 0 ? (
                  <div className="space-y-2">
                    {part.recent_transactions.map((txn: any) => (
                      <div key={txn.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <div className="flex items-center gap-3">
                          <History className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium capitalize">{txn.txn_type}</p>
                            <p className="text-sm text-muted-foreground">{new Date(txn.created_at).toLocaleString()}</p>
                            {txn.note && <p className="text-xs text-muted-foreground mt-1">{txn.note}</p>}
                          </div>
                        </div>
                        <Badge variant={txn.qty > 0 ? "outline" : "secondary"}>
                          {txn.qty > 0 ? "+" : ""}
                          {txn.qty} {part.uom}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-4">No transaction history</p>
                )}
              </Card>
            </TabsContent>

            <TabsContent value="bom">
              <Card className="p-4">
                {part.used_in && part.used_in.length > 0 ? (
                  <div className="space-y-2">
                    {part.used_in.map((usage: any) => (
                      <div key={usage.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <div className="flex items-center gap-3">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{usage.machine_name}</p>
                            <p className="text-sm text-muted-foreground">
                              {usage.assembly_name} ({usage.assembly_code})
                            </p>
                          </div>
                        </div>
                        <Badge variant="outline">
                          {usage.qty_required} {part.uom}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-4">Not used in any assemblies</p>
                )}
              </Card>
            </TabsContent>
          </Tabs>

          {/* Actions */}
          <div className="flex justify-end gap-2">
            <Button variant="outline">Adjust Stock</Button>
            <Button variant="outline">Receive Stock</Button>
            <Button>Issue to Work Order</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

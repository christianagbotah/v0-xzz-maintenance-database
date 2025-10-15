"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PartsInventory } from "@/components/parts-inventory"
import { StockLocations } from "@/components/stock-locations"
import { InventoryTransactions } from "@/components/inventory-transactions"
import { Search, Plus, Filter, AlertTriangle } from "lucide-react"

export function InventoryManagement() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory Management</h1>
          <p className="text-muted-foreground">Manage parts inventory and stock levels</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <AlertTriangle className="mr-2 h-4 w-4" />
            Low Stock Alerts
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Part
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search parts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      <Tabs defaultValue="parts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="parts">Parts Inventory</TabsTrigger>
          <TabsTrigger value="locations">Stock Locations</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="parts">
          <PartsInventory searchQuery={searchQuery} />
        </TabsContent>

        <TabsContent value="locations">
          <StockLocations />
        </TabsContent>

        <TabsContent value="transactions">
          <InventoryTransactions />
        </TabsContent>
      </Tabs>
    </div>
  )
}

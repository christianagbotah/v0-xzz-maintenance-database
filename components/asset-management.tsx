"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AssetTree } from "@/components/asset-tree"
import { MachineDetail } from "@/components/machine-detail"
import { Search, Plus, Filter } from "lucide-react"

export function AssetManagement() {
  const [selectedMachineId, setSelectedMachineId] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Asset Management</h1>
          <p className="text-muted-foreground">Manage factory assets and equipment hierarchy</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Asset
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[350px_1fr]">
        {/* Left Panel - Asset Tree */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search assets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>

            <AssetTree searchQuery={searchQuery} onSelectMachine={setSelectedMachineId} />
          </div>
        </Card>

        {/* Right Panel - Machine Detail */}
        <div>
          {selectedMachineId ? (
            <MachineDetail machineId={selectedMachineId} />
          ) : (
            <Card className="p-12 text-center">
              <div className="mx-auto max-w-md space-y-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">No Asset Selected</h3>
                  <p className="text-sm text-muted-foreground">
                    Select a machine from the asset tree to view details, assemblies, and parts
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

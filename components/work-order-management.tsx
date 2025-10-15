"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { WorkOrderBoard } from "@/components/work-order-board"
import { WorkOrderList } from "@/components/work-order-list"
import { WorkOrderDialog } from "@/components/work-order-dialog"
import { Search, Plus, Filter, LayoutGrid, List } from "lucide-react"

export function WorkOrderManagement() {
  const [view, setView] = useState<"board" | "list">("board")
  const [searchQuery, setSearchQuery] = useState("")
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const handleWorkOrderCreated = () => {
    setShowCreateDialog(false)
    setRefreshKey((prev) => prev + 1)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Work Orders</h1>
          <p className="text-muted-foreground">Manage maintenance work orders and tasks</p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Create Work Order
        </Button>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-2">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search work orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-border p-1">
          <Button
            variant={view === "board" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("board")}
            className="h-8"
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant={view === "list" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("list")}
            className="h-8"
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="my">My Work Orders</TabsTrigger>
          <TabsTrigger value="urgent">Urgent</TabsTrigger>
          <TabsTrigger value="overdue">Overdue</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {view === "board" ? (
            <WorkOrderBoard searchQuery={searchQuery} refreshKey={refreshKey} />
          ) : (
            <WorkOrderList searchQuery={searchQuery} refreshKey={refreshKey} />
          )}
        </TabsContent>

        <TabsContent value="my">
          <Card className="p-6 text-center">
            <p className="text-muted-foreground">My work orders view</p>
          </Card>
        </TabsContent>

        <TabsContent value="urgent">
          <Card className="p-6 text-center">
            <p className="text-muted-foreground">Urgent work orders view</p>
          </Card>
        </TabsContent>

        <TabsContent value="overdue">
          <Card className="p-6 text-center">
            <p className="text-muted-foreground">Overdue work orders view</p>
          </Card>
        </TabsContent>
      </Tabs>

      <WorkOrderDialog open={showCreateDialog} onOpenChange={setShowCreateDialog} onSuccess={handleWorkOrderCreated} />
    </div>
  )
}

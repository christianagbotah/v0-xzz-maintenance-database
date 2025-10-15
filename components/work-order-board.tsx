"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { WorkOrderDetailDialog } from "@/components/work-order-detail-dialog"
import { Clock, AlertTriangle, Wrench } from "lucide-react"
import { cn } from "@/lib/utils"

interface WorkOrder {
  id: number
  code: string
  title: string
  machine_name: string
  machine_code: string
  status: string
  priority: string
  requested_at: string
  assignee_team: string | null
}

interface WorkOrderBoardProps {
  searchQuery: string
  refreshKey: number
}

const statusColumns = [
  { id: "draft", label: "Draft", color: "border-muted-foreground" },
  { id: "planned", label: "Planned", color: "border-blue-500" },
  { id: "in_progress", label: "In Progress", color: "border-warning" },
  { id: "waiting_parts", label: "Waiting Parts", color: "border-red-500" },
  { id: "completed", label: "Completed", color: "border-success" },
]

export function WorkOrderBoard({ searchQuery, refreshKey }: WorkOrderBoardProps) {
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedWorkOrder, setSelectedWorkOrder] = useState<number | null>(null)

  useEffect(() => {
    fetch("/api/work-orders")
      .then((res) => res.json())
      .then((data) => {
        setWorkOrders(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching work orders:", error)
        setLoading(false)
      })
  }, [refreshKey])

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "urgent":
        return <AlertTriangle className="h-3.5 w-3.5 text-red-500" />
      case "high":
        return <AlertTriangle className="h-3.5 w-3.5 text-warning" />
      default:
        return null
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "urgent":
        return <Badge className="bg-red-500/20 text-red-500 hover:bg-red-500/30">Urgent</Badge>
      case "high":
        return <Badge className="bg-warning/20 text-warning hover:bg-warning/30">High</Badge>
      case "normal":
        return <Badge variant="secondary">Normal</Badge>
      case "low":
        return <Badge variant="outline">Low</Badge>
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  const getWorkOrdersByStatus = (status: string) => {
    return workOrders.filter((wo) => wo.status === status)
  }

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
        {statusColumns.map((column) => (
          <Card key={column.id} className="p-4">
            <div className="h-8 w-32 animate-pulse rounded bg-muted mb-4" />
            <div className="space-y-2">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="h-24 animate-pulse rounded bg-muted" />
              ))}
            </div>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
        {statusColumns.map((column) => {
          const columnWorkOrders = getWorkOrdersByStatus(column.id)
          return (
            <Card key={column.id} className={cn("p-4 border-t-4", column.color)}>
              <div className="mb-4">
                <h3 className="font-semibold">{column.label}</h3>
                <p className="text-sm text-muted-foreground">{columnWorkOrders.length} work orders</p>
              </div>

              <div className="space-y-2">
                {columnWorkOrders.map((wo) => (
                  <Card
                    key={wo.id}
                    className="p-3 cursor-pointer hover:bg-accent transition-colors"
                    onClick={() => setSelectedWorkOrder(wo.id)}
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-mono text-muted-foreground">{wo.code}</span>
                        {getPriorityIcon(wo.priority)}
                      </div>

                      <h4 className="text-sm font-medium line-clamp-2">{wo.title}</h4>

                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Wrench className="h-3 w-3" />
                        <span className="truncate">{wo.machine_name}</span>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        {getPriorityBadge(wo.priority)}
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>{new Date(wo.requested_at).toLocaleDateString()}</span>
                        </div>
                      </div>

                      {wo.assignee_team && (
                        <div className="text-xs text-muted-foreground">
                          <span>Team: {wo.assignee_team}</span>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}

                {columnWorkOrders.length === 0 && (
                  <div className="py-8 text-center text-sm text-muted-foreground">No work orders</div>
                )}
              </div>
            </Card>
          )
        })}
      </div>

      {selectedWorkOrder && (
        <WorkOrderDetailDialog
          workOrderId={selectedWorkOrder}
          open={!!selectedWorkOrder}
          onOpenChange={(open) => !open && setSelectedWorkOrder(null)}
        />
      )}
    </>
  )
}

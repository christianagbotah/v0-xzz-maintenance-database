"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { WorkOrderDetailDialog } from "@/components/work-order-detail-dialog"
import { Clock, Wrench } from "lucide-react"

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

interface WorkOrderListProps {
  searchQuery: string
  refreshKey: number
}

export function WorkOrderList({ searchQuery, refreshKey }: WorkOrderListProps) {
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "draft":
        return <Badge variant="outline">Draft</Badge>
      case "planned":
        return <Badge className="bg-blue-500/20 text-blue-500 hover:bg-blue-500/30">Planned</Badge>
      case "in_progress":
        return <Badge className="bg-warning/20 text-warning hover:bg-warning/30">In Progress</Badge>
      case "waiting_parts":
        return <Badge className="bg-red-500/20 text-red-500 hover:bg-red-500/30">Waiting Parts</Badge>
      case "completed":
        return <Badge className="bg-success/20 text-success hover:bg-success/30">Completed</Badge>
      case "canceled":
        return <Badge variant="secondary">Canceled</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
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

  if (loading) {
    return (
      <Card className="p-6">
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded bg-muted" />
          ))}
        </div>
      </Card>
    )
  }

  return (
    <>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium">Code</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Title</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Machine</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Priority</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Team</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Requested</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {workOrders.map((wo) => (
                <tr
                  key={wo.id}
                  className="cursor-pointer hover:bg-accent transition-colors"
                  onClick={() => setSelectedWorkOrder(wo.id)}
                >
                  <td className="px-4 py-3">
                    <span className="font-mono text-sm">{wo.code}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-medium">{wo.title}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Wrench className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <div className="text-sm">{wo.machine_name}</div>
                        <div className="text-xs text-muted-foreground">{wo.machine_code}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">{getStatusBadge(wo.status)}</td>
                  <td className="px-4 py-3">{getPriorityBadge(wo.priority)}</td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-muted-foreground">{wo.assignee_team || "Unassigned"}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{new Date(wo.requested_at).toLocaleDateString()}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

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

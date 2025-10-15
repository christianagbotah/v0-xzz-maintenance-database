"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Clock, User, Wrench, Package } from "lucide-react"

interface WorkOrderDetailDialogProps {
  workOrderId: number
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function WorkOrderDetailDialog({ workOrderId, open, onOpenChange }: WorkOrderDetailDialogProps) {
  const [workOrder, setWorkOrder] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (open && workOrderId) {
      fetch(`/api/work-orders/${workOrderId}`)
        .then((res) => res.json())
        .then((data) => {
          setWorkOrder(data)
          setLoading(false)
        })
        .catch((error) => {
          console.error("Error fetching work order:", error)
          setLoading(false)
        })
    }
  }, [workOrderId, open])

  if (loading || !workOrder) {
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "in_progress":
        return <Badge className="bg-warning/20 text-warning hover:bg-warning/30">In Progress</Badge>
      case "completed":
        return <Badge className="bg-success/20 text-success hover:bg-success/30">Completed</Badge>
      case "waiting_parts":
        return <Badge className="bg-red-500/20 text-red-500 hover:bg-red-500/30">Waiting Parts</Badge>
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
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <DialogTitle>{workOrder.title}</DialogTitle>
              {getStatusBadge(workOrder.status)}
              {getPriorityBadge(workOrder.priority)}
            </div>
            <p className="text-sm text-muted-foreground font-mono">{workOrder.code}</p>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Overview */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Machine</p>
                <p className="font-medium">{workOrder.machine_name}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Assigned Team</p>
                <p className="font-medium">{workOrder.assignee_team || "Unassigned"}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Requested</p>
                <p className="font-medium">{new Date(workOrder.requested_at).toLocaleString()}</p>
              </div>
            </div>
            {workOrder.started_at && (
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Started</p>
                  <p className="font-medium">{new Date(workOrder.started_at).toLocaleString()}</p>
                </div>
              </div>
            )}
          </div>

          {workOrder.description && (
            <div>
              <h4 className="text-sm font-medium mb-2">Description</h4>
              <p className="text-sm text-muted-foreground">{workOrder.description}</p>
            </div>
          )}

          {/* Tabs */}
          <Tabs defaultValue="tasks" className="space-y-4">
            <TabsList>
              <TabsTrigger value="tasks">Tasks</TabsTrigger>
              <TabsTrigger value="labor">Labor</TabsTrigger>
              <TabsTrigger value="materials">Materials</TabsTrigger>
            </TabsList>

            <TabsContent value="tasks">
              <Card className="p-4">
                {workOrder.tasks && workOrder.tasks.length > 0 ? (
                  <div className="space-y-2">
                    {workOrder.tasks.map((task: any) => (
                      <div key={task.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                        <Checkbox checked={task.is_done} className="mt-1" />
                        <div className="flex-1">
                          <p className={task.is_done ? "line-through text-muted-foreground" : ""}>{task.instruction}</p>
                          {task.estimated_minutes && (
                            <p className="text-xs text-muted-foreground mt-1">Est. {task.estimated_minutes} minutes</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-4">No tasks defined</p>
                )}
              </Card>
            </TabsContent>

            <TabsContent value="labor">
              <Card className="p-4">
                {workOrder.labor && workOrder.labor.length > 0 ? (
                  <div className="space-y-2">
                    {workOrder.labor.map((entry: any) => (
                      <div key={entry.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <div>
                          <p className="font-medium">{entry.user_name}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(entry.started_at).toLocaleString()}
                            {entry.ended_at && ` - ${new Date(entry.ended_at).toLocaleString()}`}
                          </p>
                        </div>
                        {entry.minutes_worked && <Badge variant="outline">{entry.minutes_worked} minutes</Badge>}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-4">No labor recorded</p>
                )}
              </Card>
            </TabsContent>

            <TabsContent value="materials">
              <Card className="p-4">
                {workOrder.materials && workOrder.materials.length > 0 ? (
                  <div className="space-y-2">
                    {workOrder.materials.map((material: any) => (
                      <div key={material.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <div className="flex items-center gap-2">
                          <Package className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{material.part_name}</p>
                            <p className="text-sm text-muted-foreground">{material.part_no}</p>
                          </div>
                        </div>
                        <Badge variant="outline">
                          {material.qty_used} {material.uom}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-4">No materials used</p>
                )}
              </Card>
            </TabsContent>
          </Tabs>

          {/* Actions */}
          <div className="flex justify-end gap-2">
            <Button variant="outline">Edit</Button>
            {workOrder.status !== "completed" && <Button>Complete Work Order</Button>}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

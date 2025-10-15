"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Calendar, Clock, Wrench, FileText, CheckCircle2 } from "lucide-react"

interface PMPlanDialogProps {
  planId: number
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PMPlanDialog({ planId, open, onOpenChange }: PMPlanDialogProps) {
  const [plan, setPlan] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (open && planId) {
      fetch(`/api/maintenance/plans/${planId}`)
        .then((res) => res.json())
        .then((data) => {
          setPlan(data)
          setLoading(false)
        })
        .catch((error) => {
          console.error("Error fetching PM plan:", error)
          setLoading(false)
        })
    }
  }, [planId, open])

  if (loading || !plan) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <div className="space-y-4">
            <div className="h-8 w-48 animate-pulse rounded bg-muted" />
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  const getPlanTypeBadge = (type: string) => {
    switch (type) {
      case "time":
        return <Badge className="bg-blue-500/20 text-blue-500 hover:bg-blue-500/30">Time-Based</Badge>
      case "meter":
        return <Badge className="bg-purple-500/20 text-purple-500 hover:bg-purple-500/30">Meter-Based</Badge>
      case "condition":
        return <Badge className="bg-warning/20 text-warning hover:bg-warning/30">Condition-Based</Badge>
      default:
        return <Badge variant="secondary">{type}</Badge>
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <DialogTitle>{plan.title}</DialogTitle>
              {getPlanTypeBadge(plan.plan_type)}
              {plan.is_overdue && <Badge className="bg-red-500/20 text-red-500 hover:bg-red-500/30">Overdue</Badge>}
            </div>
            <p className="text-sm text-muted-foreground font-mono">{plan.code}</p>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Overview */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Machine</p>
                <p className="font-medium">{plan.machine_name}</p>
                <p className="text-xs text-muted-foreground">{plan.machine_code}</p>
              </div>
            </div>
            {plan.assembly_name && (
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Assembly</p>
                  <p className="font-medium">{plan.assembly_name}</p>
                </div>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Next Due</p>
                <p className="font-medium">{new Date(plan.next_due_at).toLocaleDateString()}</p>
                <p className="text-xs text-muted-foreground">
                  {plan.is_overdue
                    ? `Overdue by ${Math.abs(plan.days_until_due)} days`
                    : `In ${plan.days_until_due} days`}
                </p>
              </div>
            </div>
            {plan.last_completed_at && (
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Last Completed</p>
                  <p className="font-medium">{new Date(plan.last_completed_at).toLocaleDateString()}</p>
                </div>
              </div>
            )}
          </div>

          {/* Frequency */}
          <Card className="p-4 bg-muted/50">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-primary" />
              <h4 className="font-medium">Frequency</h4>
            </div>
            {plan.frequency_days && <p className="text-sm">Every {plan.frequency_days} days</p>}
            {plan.meter_interval && (
              <p className="text-sm">
                Every {plan.meter_interval} {plan.meter_uom}
              </p>
            )}
          </Card>

          {/* Instructions */}
          <div>
            <h4 className="text-sm font-medium mb-2">PM Instructions</h4>
            <Card className="p-4">
              <pre className="text-sm whitespace-pre-wrap text-muted-foreground">{plan.pm_instructions}</pre>
            </Card>
          </div>

          {/* Completion History */}
          {plan.completion_history && plan.completion_history.length > 0 && (
            <div>
              <h4 className="text-sm font-medium mb-2">Completion History</h4>
              <div className="space-y-2">
                {plan.completion_history.map((completion: any) => (
                  <Card key={completion.id} className="p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">{new Date(completion.completed_at).toLocaleDateString()}</p>
                        <p className="text-xs text-muted-foreground">Work Order: {completion.work_order_code}</p>
                      </div>
                      <Badge variant="outline">{completion.duration_hours}h</Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-2">
            <Button variant="outline">Edit Plan</Button>
            <Button>Generate Work Order</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

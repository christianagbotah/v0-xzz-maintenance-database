"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PMPlanDialog } from "@/components/pm-plan-dialog"
import { Calendar, Clock, Wrench, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"

interface PMPlan {
  id: number
  code: string
  title: string
  machine_name: string
  machine_code: string
  assembly_name: string | null
  plan_type: string
  frequency_days: number | null
  meter_interval: number | null
  last_completed_at: string | null
  next_due_at: string
  is_overdue: boolean
  days_until_due: number
}

interface PMPlansProps {
  searchQuery: string
  showDueOnly: boolean
}

export function PMPlans({ searchQuery, showDueOnly }: PMPlansProps) {
  const [plans, setPlans] = useState<PMPlan[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null)

  useEffect(() => {
    fetch("/api/maintenance/plans")
      .then((res) => res.json())
      .then((data) => {
        setPlans(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching PM plans:", error)
        setLoading(false)
      })
  }, [])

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

  const getDueStatusColor = (daysUntilDue: number, isOverdue: boolean) => {
    if (isOverdue) return "text-red-500"
    if (daysUntilDue <= 7) return "text-warning"
    return "text-muted-foreground"
  }

  const getDueStatusText = (daysUntilDue: number, isOverdue: boolean) => {
    if (isOverdue) return `Overdue by ${Math.abs(daysUntilDue)} days`
    if (daysUntilDue === 0) return "Due today"
    if (daysUntilDue === 1) return "Due tomorrow"
    return `Due in ${daysUntilDue} days`
  }

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="p-6">
            <div className="h-32 animate-pulse rounded bg-muted" />
          </Card>
        ))}
      </div>
    )
  }

  const filteredPlans = plans
    .filter((plan) => {
      if (showDueOnly && plan.days_until_due > 30) return false
      if (searchQuery) {
        return (
          plan.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
          plan.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          plan.machine_name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      }
      return true
    })
    .sort((a, b) => {
      if (a.is_overdue && !b.is_overdue) return -1
      if (!a.is_overdue && b.is_overdue) return 1
      return a.days_until_due - b.days_until_due
    })

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredPlans.map((plan) => (
          <Card
            key={plan.id}
            className={cn("p-4 cursor-pointer hover:bg-accent transition-colors", plan.is_overdue && "border-red-500")}
            onClick={() => setSelectedPlan(plan.id)}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  {plan.is_overdue ? (
                    <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                  ) : (
                    <Calendar className="h-5 w-5 text-primary mt-0.5" />
                  )}
                  <div>
                    <h3 className="font-semibold line-clamp-2">{plan.title}</h3>
                    <p className="text-xs text-muted-foreground font-mono mt-1">{plan.code}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Wrench className="h-4 w-4 text-muted-foreground" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{plan.machine_name}</p>
                  <p className="text-xs text-muted-foreground">{plan.machine_code}</p>
                </div>
              </div>

              {plan.assembly_name && <p className="text-xs text-muted-foreground">Assembly: {plan.assembly_name}</p>}

              <div className="flex items-center justify-between gap-2">
                {getPlanTypeBadge(plan.plan_type)}
                {plan.frequency_days && (
                  <span className="text-xs text-muted-foreground">Every {plan.frequency_days} days</span>
                )}
              </div>

              <div className="pt-2 border-t border-border">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Next Due:</span>
                  <div className="flex items-center gap-1">
                    <Clock className={cn("h-3.5 w-3.5", getDueStatusColor(plan.days_until_due, plan.is_overdue))} />
                    <span className={cn("font-medium", getDueStatusColor(plan.days_until_due, plan.is_overdue))}>
                      {getDueStatusText(plan.days_until_due, plan.is_overdue)}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{new Date(plan.next_due_at).toLocaleDateString()}</p>
              </div>

              {plan.last_completed_at && (
                <p className="text-xs text-muted-foreground">
                  Last completed: {new Date(plan.last_completed_at).toLocaleDateString()}
                </p>
              )}
            </div>
          </Card>
        ))}
      </div>

      {filteredPlans.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No PM plans found</p>
        </Card>
      )}

      {selectedPlan && (
        <PMPlanDialog
          planId={selectedPlan}
          open={!!selectedPlan}
          onOpenChange={(open) => !open && setSelectedPlan(null)}
        />
      )}
    </>
  )
}

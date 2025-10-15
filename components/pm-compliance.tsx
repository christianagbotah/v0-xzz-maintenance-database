"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, XCircle, Clock, TrendingUp } from "lucide-react"

interface ComplianceData {
  overall_compliance: number
  completed_on_time: number
  completed_late: number
  overdue: number
  upcoming: number
  by_machine: Array<{
    machine_name: string
    compliance_rate: number
    total_plans: number
    completed: number
    overdue: number
  }>
}

export function PMCompliance() {
  const [data, setData] = useState<ComplianceData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/maintenance/compliance")
      .then((res) => res.json())
      .then((data) => {
        setData(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching compliance data:", error)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="p-6">
              <div className="h-20 animate-pulse rounded bg-muted" />
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Overall Compliance</p>
              <p className="text-3xl font-bold mt-2">{data.overall_compliance}%</p>
            </div>
            <div className="p-3 rounded-lg bg-success/10">
              <TrendingUp className="h-6 w-6 text-success" />
            </div>
          </div>
          <Progress value={data.overall_compliance} className="mt-4" />
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Completed On Time</p>
              <p className="text-3xl font-bold mt-2">{data.completed_on_time}</p>
            </div>
            <div className="p-3 rounded-lg bg-success/10">
              <CheckCircle2 className="h-6 w-6 text-success" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Overdue</p>
              <p className="text-3xl font-bold mt-2">{data.overdue}</p>
            </div>
            <div className="p-3 rounded-lg bg-red-500/10">
              <XCircle className="h-6 w-6 text-red-500" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Upcoming (30 days)</p>
              <p className="text-3xl font-bold mt-2">{data.upcoming}</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500/10">
              <Clock className="h-6 w-6 text-blue-500" />
            </div>
          </div>
        </Card>
      </div>

      {/* Compliance by Machine */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Compliance by Machine</h3>
        <div className="space-y-4">
          {data.by_machine.map((machine, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium">{machine.machine_name}</p>
                  <p className="text-sm text-muted-foreground">
                    {machine.completed} of {machine.total_plans} plans completed
                    {machine.overdue > 0 && ` • ${machine.overdue} overdue`}
                  </p>
                </div>
                <span className="text-lg font-bold">{machine.compliance_rate}%</span>
              </div>
              <Progress value={machine.compliance_rate} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

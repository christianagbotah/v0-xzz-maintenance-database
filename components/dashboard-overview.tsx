"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { AlertTriangle, CheckCircle2, Clock, TrendingUp, Wrench, Package } from "lucide-react"

interface DashboardStats {
  openWorkOrders: number
  urgentWorkOrders: number
  pmDueSoon: number
  lowStockItems: number
  activeMachines: number
  downtimeToday: number
}

export function DashboardOverview() {
  const [stats, setStats] = useState<DashboardStats>({
    openWorkOrders: 0,
    urgentWorkOrders: 0,
    pmDueSoon: 0,
    lowStockItems: 0,
    activeMachines: 0,
    downtimeToday: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch dashboard stats
    fetch("/api/dashboard/stats")
      .then((res) => res.json())
      .then((data) => {
        setStats(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching dashboard stats:", error)
        setLoading(false)
      })
  }, [])

  const statCards = [
    {
      title: "Open Work Orders",
      value: stats.openWorkOrders,
      icon: Wrench,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Urgent Priority",
      value: stats.urgentWorkOrders,
      icon: AlertTriangle,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
    },
    {
      title: "PM Due Soon",
      value: stats.pmDueSoon,
      icon: Clock,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Low Stock Items",
      value: stats.lowStockItems,
      icon: Package,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Active Machines",
      value: stats.activeMachines,
      icon: CheckCircle2,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Downtime Today (hrs)",
      value: stats.downtimeToday.toFixed(1),
      icon: TrendingUp,
      color: "text-muted-foreground",
      bgColor: "bg-muted",
    },
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Loading maintenance system overview...</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="p-6">
              <div className="h-20 animate-pulse bg-muted rounded" />
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to XZZ Maintenance Management System</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {statCards.map((stat) => (
          <Card key={stat.title} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <p className="text-3xl font-bold mt-2">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Work Orders</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="font-medium">WO-2024-001</p>
                <p className="text-sm text-muted-foreground">Hydraulic leak repair</p>
              </div>
              <span className="px-2 py-1 text-xs font-medium rounded bg-warning/20 text-warning">In Progress</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="font-medium">WO-2024-004</p>
                <p className="text-sm text-muted-foreground">Pressure sensor replacement</p>
              </div>
              <span className="px-2 py-1 text-xs font-medium rounded bg-red-500/20 text-red-500">Waiting Parts</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Upcoming Maintenance</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="font-medium">PM-PRS1001-01</p>
                <p className="text-sm text-muted-foreground">Hydraulic System Monthly Check</p>
              </div>
              <span className="text-sm text-muted-foreground">15 days</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="font-medium">PM-PRS1001-02</p>
                <p className="text-sm text-muted-foreground">Electrical System Inspection</p>
              </div>
              <span className="text-sm text-muted-foreground">45 days</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

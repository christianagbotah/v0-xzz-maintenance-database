"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { AssemblyTree } from "@/components/assembly-tree"
import { Calendar, FileText, Settings, ChevronRight } from "lucide-react"

interface MachineData {
  id: number
  code: string
  name: string
  manufacturer: string
  model: string
  serial_no: string
  install_date: string
  criticality: number
  status: string
  line: string
  area: string
  site: string
}

interface MachineDetailProps {
  machineId: number
}

export function MachineDetail({ machineId }: MachineDetailProps) {
  const [machine, setMachine] = useState<MachineData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetch(`/api/assets/machines/${machineId}`)
      .then((res) => res.json())
      .then((data) => {
        setMachine(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching machine details:", error)
        setLoading(false)
      })
  }, [machineId])

  if (loading) {
    return (
      <Card className="p-6">
        <div className="space-y-4">
          <div className="h-8 w-48 animate-pulse rounded bg-muted" />
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
        </div>
      </Card>
    )
  }

  if (!machine) {
    return (
      <Card className="p-6">
        <p className="text-muted-foreground">Machine not found</p>
      </Card>
    )
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-success/20 text-success hover:bg-success/30">Active</Badge>
      case "spare":
        return <Badge className="bg-warning/20 text-warning hover:bg-warning/30">Spare</Badge>
      case "retired":
        return <Badge variant="secondary">Retired</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getCriticalityColor = (criticality: number) => {
    if (criticality >= 4) return "text-red-500"
    if (criticality === 3) return "text-warning"
    return "text-muted-foreground"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <span>{machine.site}</span>
                <ChevronRight className="h-3 w-3" />
                <span>{machine.area}</span>
                <ChevronRight className="h-3 w-3" />
                <span>{machine.line}</span>
              </div>
              <h2 className="text-2xl font-bold">{machine.name}</h2>
              <p className="text-muted-foreground">{machine.code}</p>
            </div>
            <div className="flex items-center gap-2">
              {getStatusBadge(machine.status)}
              <Badge variant="outline" className={getCriticalityColor(machine.criticality)}>
                Criticality {machine.criticality}
              </Badge>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm text-muted-foreground">Manufacturer</p>
              <p className="font-medium">{machine.manufacturer}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Model</p>
              <p className="font-medium">{machine.model}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Serial Number</p>
              <p className="font-medium">{machine.serial_no}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Install Date</p>
              <p className="font-medium">{new Date(machine.install_date).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <FileText className="mr-2 h-4 w-4" />
              Create Work Order
            </Button>
            <Button variant="outline" size="sm">
              <Calendar className="mr-2 h-4 w-4" />
              Schedule PM
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="mr-2 h-4 w-4" />
              Edit Details
            </Button>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="assemblies" className="space-y-4">
        <TabsList>
          <TabsTrigger value="assemblies">Assemblies & Parts</TabsTrigger>
          <TabsTrigger value="workorders">Work Orders</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="assemblies">
          <AssemblyTree machineId={machineId} />
        </TabsContent>

        <TabsContent value="workorders">
          <Card className="p-6">
            <p className="text-muted-foreground">Work orders will be displayed here</p>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance">
          <Card className="p-6">
            <p className="text-muted-foreground">Maintenance plans will be displayed here</p>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card className="p-6">
            <p className="text-muted-foreground">Machine history will be displayed here</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

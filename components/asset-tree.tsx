"use client"

import { useEffect, useState } from "react"
import { ChevronRight, ChevronDown, Factory, MapPin, Layers, Cog } from "lucide-react"
import { cn } from "@/lib/utils"

interface Site {
  id: number
  code: string
  name: string
  areas: Area[]
}

interface Area {
  id: number
  name: string
  lines: Line[]
}

interface Line {
  id: number
  name: string
  machines: Machine[]
}

interface Machine {
  id: number
  code: string
  name: string
  status: string
  criticality: number
}

interface AssetTreeProps {
  searchQuery: string
  onSelectMachine: (machineId: number) => void
}

export function AssetTree({ searchQuery, onSelectMachine }: AssetTreeProps) {
  const [sites, setSites] = useState<Site[]>([])
  const [loading, setLoading] = useState(true)
  const [expandedSites, setExpandedSites] = useState<Set<number>>(new Set())
  const [expandedAreas, setExpandedAreas] = useState<Set<number>>(new Set())
  const [expandedLines, setExpandedLines] = useState<Set<number>>(new Set())
  const [selectedMachine, setSelectedMachine] = useState<number | null>(null)

  useEffect(() => {
    fetch("/api/assets/tree")
      .then((res) => res.json())
      .then((data) => {
        setSites(data)
        setLoading(false)
        // Auto-expand first site
        if (data.length > 0) {
          setExpandedSites(new Set([data[0].id]))
        }
      })
      .catch((error) => {
        console.error("Error fetching asset tree:", error)
        setLoading(false)
      })
  }, [])

  const toggleSite = (siteId: number) => {
    const newExpanded = new Set(expandedSites)
    if (newExpanded.has(siteId)) {
      newExpanded.delete(siteId)
    } else {
      newExpanded.add(siteId)
    }
    setExpandedSites(newExpanded)
  }

  const toggleArea = (areaId: number) => {
    const newExpanded = new Set(expandedAreas)
    if (newExpanded.has(areaId)) {
      newExpanded.delete(areaId)
    } else {
      newExpanded.add(areaId)
    }
    setExpandedAreas(newExpanded)
  }

  const toggleLine = (lineId: number) => {
    const newExpanded = new Set(expandedLines)
    if (newExpanded.has(lineId)) {
      newExpanded.delete(lineId)
    } else {
      newExpanded.add(lineId)
    }
    setExpandedLines(newExpanded)
  }

  const handleSelectMachine = (machineId: number) => {
    setSelectedMachine(machineId)
    onSelectMachine(machineId)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "text-success"
      case "spare":
        return "text-warning"
      case "retired":
        return "text-muted-foreground"
      default:
        return "text-muted-foreground"
    }
  }

  if (loading) {
    return (
      <div className="space-y-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-8 animate-pulse rounded bg-muted" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-1">
      {sites.map((site) => (
        <div key={site.id}>
          {/* Site */}
          <button
            onClick={() => toggleSite(site.id)}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-accent"
          >
            {expandedSites.has(site.id) ? (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            )}
            <Factory className="h-4 w-4 text-primary" />
            <span className="font-medium">{site.name}</span>
            <span className="ml-auto text-xs text-muted-foreground">{site.code}</span>
          </button>

          {/* Areas */}
          {expandedSites.has(site.id) &&
            site.areas.map((area) => (
              <div key={area.id} className="ml-4">
                <button
                  onClick={() => toggleArea(area.id)}
                  className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-accent"
                >
                  {expandedAreas.has(area.id) ? (
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  )}
                  <MapPin className="h-4 w-4 text-blue-400" />
                  <span>{area.name}</span>
                </button>

                {/* Lines */}
                {expandedAreas.has(area.id) &&
                  area.lines.map((line) => (
                    <div key={line.id} className="ml-4">
                      <button
                        onClick={() => toggleLine(line.id)}
                        className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-accent"
                      >
                        {expandedLines.has(line.id) ? (
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        )}
                        <Layers className="h-4 w-4 text-purple-400" />
                        <span>{line.name}</span>
                      </button>

                      {/* Machines */}
                      {expandedLines.has(line.id) &&
                        line.machines.map((machine) => (
                          <button
                            key={machine.id}
                            onClick={() => handleSelectMachine(machine.id)}
                            className={cn(
                              "ml-4 flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-accent",
                              selectedMachine === machine.id && "bg-accent",
                            )}
                          >
                            <Cog className={cn("h-4 w-4", getStatusColor(machine.status))} />
                            <span className="flex-1 text-left">{machine.name}</span>
                            <span className="text-xs text-muted-foreground">{machine.code}</span>
                          </button>
                        ))}
                    </div>
                  ))}
              </div>
            ))}
        </div>
      ))}
    </div>
  )
}

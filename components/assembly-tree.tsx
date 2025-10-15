"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { ChevronRight, ChevronDown, Box, Package } from "lucide-react"
import { cn } from "@/lib/utils"

interface Part {
  part_no: string
  name: string
  qty_required: number
  uom: string
  qty_on_hand: number
}

interface Assembly {
  id: number
  code: string
  name: string
  position: string
  level: number
  parts: Part[]
  children: Assembly[]
}

interface AssemblyTreeProps {
  machineId: number
}

export function AssemblyTree({ machineId }: AssemblyTreeProps) {
  const [assemblies, setAssemblies] = useState<Assembly[]>([])
  const [loading, setLoading] = useState(true)
  const [expandedAssemblies, setExpandedAssemblies] = useState<Set<number>>(new Set())

  useEffect(() => {
    fetch(`/api/assets/machines/${machineId}/assemblies`)
      .then((res) => res.json())
      .then((data) => {
        setAssemblies(data)
        setLoading(false)
        // Auto-expand all assemblies
        const allIds = new Set<number>()
        const collectIds = (items: Assembly[]) => {
          items.forEach((item) => {
            allIds.add(item.id)
            if (item.children) collectIds(item.children)
          })
        }
        collectIds(data)
        setExpandedAssemblies(allIds)
      })
      .catch((error) => {
        console.error("Error fetching assemblies:", error)
        setLoading(false)
      })
  }, [machineId])

  const toggleAssembly = (assemblyId: number) => {
    const newExpanded = new Set(expandedAssemblies)
    if (newExpanded.has(assemblyId)) {
      newExpanded.delete(assemblyId)
    } else {
      newExpanded.add(assemblyId)
    }
    setExpandedAssemblies(newExpanded)
  }

  const renderAssembly = (assembly: Assembly, depth = 0) => {
    const hasChildren = assembly.children && assembly.children.length > 0
    const hasParts = assembly.parts && assembly.parts.length > 0
    const isExpanded = expandedAssemblies.has(assembly.id)

    return (
      <div key={assembly.id} style={{ marginLeft: `${depth * 16}px` }}>
        {/* Assembly */}
        <div
          className={cn(
            "flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-accent cursor-pointer",
            depth === 0 && "bg-muted/50",
          )}
          onClick={() => toggleAssembly(assembly.id)}
        >
          {hasChildren || hasParts ? (
            isExpanded ? (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            )
          ) : (
            <div className="w-4" />
          )}
          <Box className="h-4 w-4 text-primary" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-medium">{assembly.name}</span>
              <span className="text-xs text-muted-foreground">{assembly.code}</span>
            </div>
            {assembly.position && <p className="text-xs text-muted-foreground">Position: {assembly.position}</p>}
          </div>
        </div>

        {/* Parts */}
        {isExpanded && hasParts && (
          <div className="ml-6 mt-1 space-y-1">
            {assembly.parts.map((part) => (
              <div
                key={part.part_no}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm bg-card border border-border"
              >
                <Package className="h-3.5 w-3.5 text-muted-foreground" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{part.name}</span>
                    <span className="text-xs text-muted-foreground">{part.part_no}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>
                      Required: {part.qty_required} {part.uom}
                    </span>
                    <span className={cn(part.qty_on_hand < part.qty_required && "text-warning")}>
                      On Hand: {part.qty_on_hand} {part.uom}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Child Assemblies */}
        {isExpanded && hasChildren && (
          <div className="mt-1">{assembly.children.map((child) => renderAssembly(child, depth + 1))}</div>
        )}
      </div>
    )
  }

  if (loading) {
    return (
      <Card className="p-6">
        <div className="space-y-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-12 animate-pulse rounded bg-muted" />
          ))}
        </div>
      </Card>
    )
  }

  if (assemblies.length === 0) {
    return (
      <Card className="p-6 text-center">
        <p className="text-muted-foreground">No assemblies configured for this machine</p>
      </Card>
    )
  }

  return (
    <Card className="p-4">
      <div className="space-y-1">{assemblies.map((assembly) => renderAssembly(assembly))}</div>
    </Card>
  )
}

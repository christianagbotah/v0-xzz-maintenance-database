"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PMCalendar } from "@/components/pm-calendar"
import { PMPlans } from "@/components/pm-plans"
import { PMCompliance } from "@/components/pm-compliance"
import { Search, Plus, Filter, CalendarIcon } from "lucide-react"

export function MaintenanceManagement() {
  const [searchQuery, setSearchQuery] = useState("")
  const [view, setView] = useState<"calendar" | "list">("calendar")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Preventive Maintenance</h1>
          <p className="text-muted-foreground">Schedule and track preventive maintenance plans</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create PM Plan
        </Button>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-2">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search PM plans..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-border p-1">
          <Button
            variant={view === "calendar" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("calendar")}
            className="h-8"
          >
            <CalendarIcon className="h-4 w-4" />
          </Button>
          <Button
            variant={view === "list" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("list")}
            className="h-8"
          >
            List
          </Button>
        </div>
      </div>

      <Tabs defaultValue="schedule" className="space-y-4">
        <TabsList>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="plans">PM Plans</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="schedule">
          {view === "calendar" ? <PMCalendar /> : <PMPlans searchQuery={searchQuery} showDueOnly />}
        </TabsContent>

        <TabsContent value="plans">
          <PMPlans searchQuery={searchQuery} showDueOnly={false} />
        </TabsContent>

        <TabsContent value="compliance">
          <PMCompliance />
        </TabsContent>
      </Tabs>
    </div>
  )
}

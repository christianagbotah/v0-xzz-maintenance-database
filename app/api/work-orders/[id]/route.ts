import { NextResponse } from "next/server"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  // Mock data - replace with actual database query
  const workOrdersData: Record<string, any> = {
    "1": {
      id: 1,
      code: "WO-2024-001",
      title: "Hydraulic leak repair",
      description: "Hydraulic oil leak detected at pump seal. Requires immediate attention to prevent further damage.",
      machine_name: "200T Hydraulic Press",
      machine_code: "PRS-1001",
      status: "in_progress",
      priority: "high",
      requested_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      started_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      assignee_team: "Maintenance Team A",
      tasks: [
        { id: 1, seq: 1, instruction: "Isolate machine and lock out", estimated_minutes: 15, is_done: true },
        { id: 2, seq: 2, instruction: "Drain hydraulic system", estimated_minutes: 30, is_done: true },
        { id: 3, seq: 3, instruction: "Remove old pump seals", estimated_minutes: 45, is_done: true },
        { id: 4, seq: 4, instruction: "Install new seals", estimated_minutes: 45, is_done: false },
        { id: 5, seq: 5, instruction: "Refill hydraulic oil", estimated_minutes: 20, is_done: false },
        { id: 6, seq: 6, instruction: "Test for leaks", estimated_minutes: 30, is_done: false },
      ],
      labor: [
        {
          id: 1,
          user_name: "John Smith",
          started_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          ended_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000).toISOString(),
          minutes_worked: 180,
        },
      ],
      materials: [],
    },
    "4": {
      id: 4,
      code: "WO-2024-004",
      title: "Pressure sensor replacement",
      description: "Pressure sensor reading erratic values. Replacement part ordered.",
      machine_name: "200T Hydraulic Press",
      machine_code: "PRS-1001",
      status: "waiting_parts",
      priority: "high",
      requested_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      assignee_team: "Maintenance Team A",
      tasks: [],
      labor: [],
      materials: [],
    },
  }

  const workOrder = workOrdersData[id]

  if (!workOrder) {
    return NextResponse.json({ error: "Work order not found" }, { status: 404 })
  }

  return NextResponse.json(workOrder)
}

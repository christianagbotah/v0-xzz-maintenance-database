import { NextResponse } from "next/server"

export async function GET() {
  // Mock data - replace with actual database queries
  const workOrders = [
    {
      id: 1,
      code: "WO-2024-001",
      title: "Hydraulic leak repair",
      machine_name: "200T Hydraulic Press",
      machine_code: "PRS-1001",
      status: "in_progress",
      priority: "high",
      requested_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      assignee_team: "Maintenance Team A",
    },
    {
      id: 2,
      code: "WO-2024-002",
      title: "Monthly PM - Hydraulic System",
      machine_name: "200T Hydraulic Press",
      machine_code: "PRS-1001",
      status: "planned",
      priority: "normal",
      requested_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      assignee_team: "Maintenance Team A",
    },
    {
      id: 3,
      code: "WO-2024-003",
      title: "Robot gripper malfunction",
      machine_name: "Robotic Assembly Station",
      machine_code: "ASM-3001",
      status: "completed",
      priority: "urgent",
      requested_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      assignee_team: "Maintenance Team B",
    },
    {
      id: 4,
      code: "WO-2024-004",
      title: "Pressure sensor replacement",
      machine_name: "200T Hydraulic Press",
      machine_code: "PRS-1001",
      status: "waiting_parts",
      priority: "high",
      requested_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      assignee_team: "Maintenance Team A",
    },
    {
      id: 5,
      code: "WO-2024-005",
      title: "Paint booth filter change",
      machine_name: "Spray Booth System",
      machine_code: "PNT-5001",
      status: "draft",
      priority: "low",
      requested_at: new Date().toISOString(),
      assignee_team: "Maintenance Team B",
    },
  ]

  return NextResponse.json(workOrders)
}

export async function POST(request: Request) {
  const body = await request.json()

  // Mock response - in production, insert into database
  const newWorkOrder = {
    id: Date.now(),
    code: `WO-2024-${String(Date.now()).slice(-3)}`,
    ...body,
    status: "draft",
    requested_at: new Date().toISOString(),
  }

  return NextResponse.json(newWorkOrder, { status: 201 })
}

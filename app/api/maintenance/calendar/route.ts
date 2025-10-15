import { NextResponse } from "next/server"

export async function GET() {
  // Mock data - replace with actual database queries
  const events = [
    {
      id: 1,
      code: "PM-PRS1001-01",
      title: "Hydraulic System Monthly Check",
      machine_name: "200T Hydraulic Press",
      plan_type: "time",
      next_due_at: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 2,
      code: "PM-PRS1001-02",
      title: "Electrical System Quarterly Inspection",
      machine_name: "200T Hydraulic Press",
      plan_type: "time",
      next_due_at: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 3,
      code: "PM-PRS1001-04",
      title: "Filter Change - Cycle Based",
      machine_name: "200T Hydraulic Press",
      plan_type: "meter",
      next_due_at: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 4,
      code: "PM-ASM3001-01",
      title: "Robot Arm Lubrication",
      machine_name: "Robotic Assembly Station",
      plan_type: "time",
      next_due_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ]

  return NextResponse.json(events)
}

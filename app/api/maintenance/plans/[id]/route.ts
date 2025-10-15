import { NextResponse } from "next/server"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  // Mock data - replace with actual database query
  const plansData: Record<string, any> = {
    "1": {
      id: 1,
      code: "PM-PRS1001-01",
      title: "Hydraulic System Monthly Check",
      machine_name: "200T Hydraulic Press",
      machine_code: "PRS-1001",
      assembly_name: "Hydraulic System",
      plan_type: "time",
      frequency_days: 30,
      meter_interval: null,
      meter_uom: null,
      last_completed_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      next_due_at: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
      is_overdue: false,
      days_until_due: 15,
      pm_instructions:
        "1. Check hydraulic oil level\n2. Inspect for leaks\n3. Replace filters if dirty\n4. Check pressure readings\n5. Lubricate pump bearings",
      completion_history: [
        {
          id: 1,
          completed_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
          work_order_code: "WO-2024-002",
          duration_hours: 2.5,
        },
        {
          id: 2,
          completed_at: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
          work_order_code: "WO-2023-156",
          duration_hours: 3.0,
        },
      ],
    },
  }

  const plan = plansData[id]

  if (!plan) {
    return NextResponse.json({ error: "PM plan not found" }, { status: 404 })
  }

  return NextResponse.json(plan)
}

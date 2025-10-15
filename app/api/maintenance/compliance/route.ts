import { NextResponse } from "next/server"

export async function GET() {
  // Mock data - replace with actual database queries
  const data = {
    overall_compliance: 87,
    completed_on_time: 24,
    completed_late: 3,
    overdue: 1,
    upcoming: 6,
    by_machine: [
      {
        machine_name: "200T Hydraulic Press (PRS-1001)",
        compliance_rate: 92,
        total_plans: 4,
        completed: 3,
        overdue: 0,
      },
      {
        machine_name: "Robotic Assembly Station (ASM-3001)",
        compliance_rate: 100,
        total_plans: 2,
        completed: 2,
        overdue: 0,
      },
      {
        machine_name: "Spray Booth System (PNT-5001)",
        compliance_rate: 67,
        total_plans: 3,
        completed: 2,
        overdue: 1,
      },
      {
        machine_name: "150T Hydraulic Press (PRS-1002)",
        compliance_rate: 85,
        total_plans: 4,
        completed: 3,
        overdue: 0,
      },
    ],
  }

  return NextResponse.json(data)
}

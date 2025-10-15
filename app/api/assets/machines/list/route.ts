import { NextResponse } from "next/server"

export async function GET() {
  // Mock data - replace with actual database query
  const machines = [
    { id: 1, code: "PRS-1001", name: "200T Hydraulic Press" },
    { id: 2, code: "PRS-1002", name: "150T Hydraulic Press" },
    { id: 3, code: "PRS-2001", name: "300T Hydraulic Press" },
    { id: 4, code: "ASM-3001", name: "Robotic Assembly Station" },
    { id: 5, code: "ASM-4001", name: "Manual Assembly Station" },
    { id: 6, code: "PNT-5001", name: "Spray Booth System" },
  ]

  return NextResponse.json(machines)
}

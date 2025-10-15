import { NextResponse } from "next/server"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  // Mock data - replace with actual database query
  const machines: Record<string, any> = {
    "1": {
      id: 1,
      code: "PRS-1001",
      name: "200T Hydraulic Press",
      manufacturer: "XZZ Heavy Industries",
      model: "HP-200",
      serial_no: "HP200-2023-001",
      install_date: "2023-01-15",
      criticality: 5,
      status: "active",
      line: "Line-01",
      area: "Press Shop",
      site: "XZZ Ghana Plant",
    },
    "4": {
      id: 4,
      code: "ASM-3001",
      name: "Robotic Assembly Station",
      manufacturer: "RoboTech",
      model: "RA-500",
      serial_no: "RA500-2023-004",
      install_date: "2023-04-05",
      criticality: 5,
      status: "active",
      line: "Assembly-A",
      area: "Assembly Hall",
      site: "XZZ Ghana Plant",
    },
  }

  const machine = machines[id]

  if (!machine) {
    return NextResponse.json({ error: "Machine not found" }, { status: 404 })
  }

  return NextResponse.json(machine)
}

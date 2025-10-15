import { NextResponse } from "next/server"

export async function GET() {
  // Mock data - replace with actual database query
  const teams = [
    { id: 1, name: "Maintenance Team A" },
    { id: 2, name: "Maintenance Team B" },
    { id: 3, name: "Planning Team" },
  ]

  return NextResponse.json(teams)
}

import { NextResponse } from "next/server"

export async function GET() {
  // Mock data - replace with actual database queries
  const locations = [
    {
      id: 1,
      code: "WH-GHA-01",
      name: "Main Warehouse - Ghana",
      site_name: "XZZ Ghana Plant",
      part_count: 8,
      total_value: 12450.75,
    },
    {
      id: 2,
      code: "WH-GHA-02",
      name: "Press Shop Storage",
      site_name: "XZZ Ghana Plant",
      part_count: 2,
      total_value: 1225.0,
    },
    {
      id: 3,
      code: "WH-NGR-01",
      name: "Main Warehouse - Nigeria",
      site_name: "XZZ Nigeria Plant",
      part_count: 0,
      total_value: 0,
    },
  ]

  return NextResponse.json(locations)
}

import { NextResponse } from "next/server"

export async function GET() {
  // Mock data - replace with actual database queries
  // In production, you would query your MySQL database here

  const stats = {
    openWorkOrders: 4,
    urgentWorkOrders: 1,
    pmDueSoon: 3,
    lowStockItems: 2,
    activeMachines: 6,
    downtimeToday: 2.5,
  }

  return NextResponse.json(stats)
}

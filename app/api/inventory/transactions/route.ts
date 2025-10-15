import { NextResponse } from "next/server"

export async function GET() {
  // Mock data - replace with actual database queries
  const transactions = [
    {
      id: 1,
      part_no: "P-0001",
      part_name: "Hydraulic Filter",
      txn_type: "receive",
      qty: 10,
      uom: "ea",
      location_code: "WH-GHA-01",
      work_order_code: null,
      note: "Purchase order PO-2024-123",
      created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      created_by_name: "Mary Johnson",
    },
    {
      id: 2,
      part_no: "P-0001",
      part_name: "Hydraulic Filter",
      txn_type: "issue",
      qty: -2,
      uom: "ea",
      location_code: "WH-GHA-01",
      work_order_code: "WO-2024-001",
      note: "Issued to work order",
      created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      created_by_name: "John Smith",
    },
    {
      id: 3,
      part_no: "P-0003",
      part_name: "Hydraulic Oil",
      txn_type: "issue",
      qty: -50,
      uom: "liter",
      location_code: "WH-GHA-01",
      work_order_code: "WO-2024-001",
      note: "Hydraulic system refill",
      created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      created_by_name: "John Smith",
    },
    {
      id: 4,
      part_no: "P-0006",
      part_name: "Bearing 6205",
      txn_type: "receive",
      qty: 20,
      uom: "ea",
      location_code: "WH-GHA-01",
      work_order_code: null,
      note: "Purchase order PO-2024-125",
      created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      created_by_name: "Mary Johnson",
    },
    {
      id: 5,
      part_no: "P-0008",
      part_name: "Grease",
      txn_type: "adjust",
      qty: -5,
      uom: "kg",
      location_code: "WH-GHA-01",
      work_order_code: null,
      note: "Inventory count adjustment",
      created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      created_by_name: "Bob Williams",
    },
  ]

  return NextResponse.json(transactions)
}

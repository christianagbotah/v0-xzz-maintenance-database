import { NextResponse } from "next/server"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  // Mock data - replace with actual database query
  const partsData: Record<string, any> = {
    "1": {
      id: 1,
      part_no: "P-0001",
      name: "Hydraulic Filter",
      spec: "10 micron, 150 PSI",
      uom: "ea",
      total_on_hand: 12,
      min_qty: 5,
      max_qty: 20,
      is_active: true,
      lots: [
        {
          id: 1,
          location_code: "WH-GHA-01",
          location_name: "Main Warehouse - Ghana",
          lot_no: "LOT-2024-001",
          qty_on_hand: 12,
          unit_cost: 45.5,
          supplier_name: "HydroTech Supplies",
          warranty_expiry: "2025-12-31",
        },
      ],
      recent_transactions: [
        {
          id: 1,
          txn_type: "receive",
          qty: 10,
          created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          note: "Purchase order PO-2024-123",
        },
        {
          id: 2,
          txn_type: "issue",
          qty: -2,
          created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          note: "Issued to WO-2024-001",
        },
      ],
      used_in: [
        {
          id: 1,
          machine_name: "200T Hydraulic Press",
          assembly_code: "HYD",
          assembly_name: "Hydraulic System",
          qty_required: 2,
        },
      ],
    },
    "4": {
      id: 4,
      part_no: "P-0004",
      name: "Pressure Sensor",
      spec: "0-300 bar, 4-20mA",
      uom: "ea",
      total_on_hand: 6,
      min_qty: 3,
      max_qty: 10,
      is_active: true,
      lots: [
        {
          id: 4,
          location_code: "WH-GHA-01",
          location_name: "Main Warehouse - Ghana",
          lot_no: "LOT-2024-004",
          qty_on_hand: 6,
          unit_cost: 125.0,
          supplier_name: "ElectroParts Ghana",
          warranty_expiry: "2027-12-31",
        },
      ],
      recent_transactions: [],
      used_in: [
        {
          id: 1,
          machine_name: "200T Hydraulic Press",
          assembly_code: "HYD",
          assembly_name: "Hydraulic System",
          qty_required: 3,
        },
        {
          id: 2,
          machine_name: "200T Hydraulic Press",
          assembly_code: "VALVE",
          assembly_name: "Control Valve Block",
          qty_required: 2,
        },
      ],
    },
  }

  const part = partsData[id] || {
    id: Number.parseInt(id),
    part_no: `P-${id.padStart(4, "0")}`,
    name: "Sample Part",
    spec: "Sample specification",
    uom: "ea",
    total_on_hand: 0,
    min_qty: 0,
    max_qty: 0,
    is_active: true,
    lots: [],
    recent_transactions: [],
    used_in: [],
  }

  return NextResponse.json(part)
}

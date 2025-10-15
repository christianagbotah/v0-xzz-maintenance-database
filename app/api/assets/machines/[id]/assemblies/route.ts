import { NextResponse } from "next/server"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  // Mock data - replace with actual database query
  const assembliesData: Record<string, any[]> = {
    "1": [
      {
        id: 1,
        code: "HYD",
        name: "Hydraulic System",
        position: "Main",
        level: 0,
        parts: [
          {
            part_no: "P-0001",
            name: "Hydraulic Filter",
            qty_required: 2,
            uom: "ea",
            qty_on_hand: 12,
          },
          {
            part_no: "P-0003",
            name: "Hydraulic Oil",
            qty_required: 50,
            uom: "liter",
            qty_on_hand: 200,
          },
          {
            part_no: "P-0004",
            name: "Pressure Sensor",
            qty_required: 3,
            uom: "ea",
            qty_on_hand: 6,
          },
        ],
        children: [
          {
            id: 4,
            code: "PUMP",
            name: "Main Hydraulic Pump",
            position: "HYD-01",
            level: 1,
            parts: [
              {
                part_no: "P-0002",
                name: "Pump Shaft Seal",
                qty_required: 2,
                uom: "ea",
                qty_on_hand: 8,
              },
              {
                part_no: "P-0006",
                name: "Bearing 6205",
                qty_required: 4,
                uom: "ea",
                qty_on_hand: 24,
              },
              {
                part_no: "P-0008",
                name: "Grease",
                qty_required: 0.5,
                uom: "kg",
                qty_on_hand: 50,
              },
            ],
            children: [],
          },
          {
            id: 5,
            code: "VALVE",
            name: "Control Valve Block",
            position: "HYD-02",
            level: 1,
            parts: [
              {
                part_no: "P-0005",
                name: "Solenoid Valve",
                qty_required: 4,
                uom: "ea",
                qty_on_hand: 15,
              },
              {
                part_no: "P-0004",
                name: "Pressure Sensor",
                qty_required: 2,
                uom: "ea",
                qty_on_hand: 6,
              },
            ],
            children: [],
          },
          {
            id: 6,
            code: "CYL",
            name: "Main Cylinder",
            position: "HYD-03",
            level: 1,
            parts: [],
            children: [],
          },
        ],
      },
      {
        id: 2,
        code: "ELEC",
        name: "Electrical System",
        position: "Main",
        level: 0,
        parts: [
          {
            part_no: "P-0009",
            name: "Electrical Cable",
            qty_required: 25,
            uom: "meter",
            qty_on_hand: 100,
          },
          {
            part_no: "P-0010",
            name: "Proximity Sensor",
            qty_required: 8,
            uom: "ea",
            qty_on_hand: 20,
          },
        ],
        children: [],
      },
      {
        id: 3,
        code: "FRAME",
        name: "Frame & Structure",
        position: "Main",
        level: 0,
        parts: [],
        children: [],
      },
    ],
    "4": [
      {
        id: 7,
        code: "ROBOT",
        name: "Robot Arm Assembly",
        position: "Main",
        level: 0,
        parts: [],
        children: [
          {
            id: 9,
            code: "GRIP",
            name: "End Effector Gripper",
            position: "ROBOT-01",
            level: 1,
            parts: [],
            children: [],
          },
        ],
      },
      {
        id: 8,
        code: "CTRL",
        name: "Control System",
        position: "Main",
        level: 0,
        parts: [],
        children: [],
      },
    ],
  }

  const assemblies = assembliesData[id] || []

  return NextResponse.json(assemblies)
}

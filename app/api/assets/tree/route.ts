import { NextResponse } from "next/server"

export async function GET() {
  // Mock data - replace with actual database queries
  const data = [
    {
      id: 1,
      code: "XZZ-GHA",
      name: "XinZhiZao Ghana Plant",
      areas: [
        {
          id: 1,
          name: "Press Shop",
          lines: [
            {
              id: 1,
              name: "Line-01",
              machines: [
                {
                  id: 1,
                  code: "PRS-1001",
                  name: "200T Hydraulic Press",
                  status: "active",
                  criticality: 5,
                },
                {
                  id: 2,
                  code: "PRS-1002",
                  name: "150T Hydraulic Press",
                  status: "active",
                  criticality: 4,
                },
              ],
            },
            {
              id: 2,
              name: "Line-02",
              machines: [
                {
                  id: 3,
                  code: "PRS-2001",
                  name: "300T Hydraulic Press",
                  status: "active",
                  criticality: 5,
                },
              ],
            },
          ],
        },
        {
          id: 2,
          name: "Assembly Hall",
          lines: [
            {
              id: 3,
              name: "Assembly-A",
              machines: [
                {
                  id: 4,
                  code: "ASM-3001",
                  name: "Robotic Assembly Station",
                  status: "active",
                  criticality: 5,
                },
              ],
            },
            {
              id: 4,
              name: "Assembly-B",
              machines: [
                {
                  id: 5,
                  code: "ASM-4001",
                  name: "Manual Assembly Station",
                  status: "active",
                  criticality: 3,
                },
              ],
            },
          ],
        },
        {
          id: 3,
          name: "Paint Shop",
          lines: [
            {
              id: 5,
              name: "Paint-01",
              machines: [
                {
                  id: 6,
                  code: "PNT-5001",
                  name: "Spray Booth System",
                  status: "active",
                  criticality: 4,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 2,
      code: "XZZ-NGR",
      name: "XinZhiZao Nigeria Plant",
      areas: [
        {
          id: 4,
          name: "Welding Shop",
          lines: [],
        },
        {
          id: 5,
          name: "Quality Control",
          lines: [],
        },
      ],
    },
  ]

  return NextResponse.json(data)
}

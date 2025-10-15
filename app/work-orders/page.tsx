import { DashboardLayout } from "@/components/dashboard-layout"
import { WorkOrderManagement } from "@/components/work-order-management"

export default function WorkOrdersPage() {
  return (
    <DashboardLayout>
      <WorkOrderManagement />
    </DashboardLayout>
  )
}

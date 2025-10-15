"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, TrendingUp, TrendingDown, RefreshCw } from "lucide-react"

interface Transaction {
  id: number
  part_no: string
  part_name: string
  txn_type: string
  qty: number
  uom: string
  location_code: string
  work_order_code: string | null
  note: string | null
  created_at: string
  created_by_name: string
}

export function InventoryTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/inventory/transactions")
      .then((res) => res.json())
      .then((data) => {
        setTransactions(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching transactions:", error)
        setLoading(false)
      })
  }, [])

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "receive":
        return <TrendingUp className="h-4 w-4 text-success" />
      case "issue":
        return <TrendingDown className="h-4 w-4 text-red-500" />
      case "return":
        return <TrendingUp className="h-4 w-4 text-blue-500" />
      case "adjust":
        return <RefreshCw className="h-4 w-4 text-warning" />
      default:
        return <Package className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getTransactionBadge = (type: string) => {
    switch (type) {
      case "receive":
        return <Badge className="bg-success/20 text-success hover:bg-success/30">Receive</Badge>
      case "issue":
        return <Badge className="bg-red-500/20 text-red-500 hover:bg-red-500/30">Issue</Badge>
      case "return":
        return <Badge className="bg-blue-500/20 text-blue-500 hover:bg-blue-500/30">Return</Badge>
      case "adjust":
        return <Badge className="bg-warning/20 text-warning hover:bg-warning/30">Adjust</Badge>
      default:
        return <Badge variant="secondary">{type}</Badge>
    }
  }

  if (loading) {
    return (
      <Card className="p-6">
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded bg-muted" />
          ))}
        </div>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-border bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">Date/Time</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Type</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Part</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Quantity</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Location</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Work Order</th>
              <th className="px-4 py-3 text-left text-sm font-medium">User</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {transactions.map((txn) => (
              <tr key={txn.id} className="hover:bg-accent transition-colors">
                <td className="px-4 py-3">
                  <span className="text-sm">{new Date(txn.created_at).toLocaleString()}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    {getTransactionIcon(txn.txn_type)}
                    {getTransactionBadge(txn.txn_type)}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium">{txn.part_name}</p>
                    <p className="text-xs text-muted-foreground font-mono">{txn.part_no}</p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <Badge variant="outline">
                    {txn.qty > 0 ? "+" : ""}
                    {txn.qty} {txn.uom}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm font-mono">{txn.location_code}</span>
                </td>
                <td className="px-4 py-3">
                  {txn.work_order_code ? (
                    <span className="text-sm font-mono">{txn.work_order_code}</span>
                  ) : (
                    <span className="text-sm text-muted-foreground">-</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm">{txn.created_by_name}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { TrackedPromise } from "@/lib/mock-data"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts"

const STATUS_COLORS: Record<string, string> = {
  "Not Started": "#94a3b8",
  "In Progress": "#418FDE",
  Completed: "#059669",
  Delayed: "#dc2626",
}

interface PromisesDashboardProps {
  promises: TrackedPromise[]
  sectors: string[]
}

export function PromisesDashboard({ promises, sectors }: PromisesDashboardProps) {
  // Status distribution for pie chart
  const statusData = Object.entries(
    promises.reduce(
      (acc, p) => {
        acc[p.status] = (acc[p.status] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    ),
  ).map(([name, value]) => ({ name, value }))

  // Sector breakdown for bar chart
  const sectorData = sectors.map((sector) => {
    const sectorPromises = promises.filter((p) => p.sector === sector)
    const avgProgress = sectorPromises.length > 0
      ? Math.round(sectorPromises.reduce((acc, p) => acc + p.progress, 0) / sectorPromises.length)
      : 0
    return { sector, count: sectorPromises.length, avgProgress }
  }).filter((s) => s.count > 0)

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Status Pie Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Promise Status Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {statusData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={STATUS_COLORS[entry.name] || "#94a3b8"}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Sector Progress Bar Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Average Progress by Sector</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectorData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                <YAxis type="category" dataKey="sector" width={90} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(value: number) => [`${value}%`, "Avg. Progress"]} />
                <Bar dataKey="avgProgress" fill="#418FDE" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

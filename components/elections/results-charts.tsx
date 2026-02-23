"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend,
} from "recharts"
import type { ElectionResult, RegionResult } from "@/lib/mock-data"

interface ResultsChartsProps {
  partyResults: ElectionResult[]
  regionResults: RegionResult[]
}

export function ResultsCharts({ partyResults, regionResults }: ResultsChartsProps) {
  const seatData = partyResults.map((r) => ({
    name: r.abbr,
    seats: r.seatsWon,
    color: r.color,
  }))

  const pieData = partyResults.map((r) => ({
    name: r.abbr,
    value: r.seatsWon,
    fill: r.color,
  }))

  const turnoutData = regionResults.map((r) => ({
    name: r.region,
    turnout: r.turnout,
    color: r.leadingPartyColor,
  }))

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Seats by Party */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Seats Won by Party</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={seatData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: "8px", fontSize: 13 }}
                  formatter={(value: number) => [value, "Seats"]}
                />
                <Bar dataKey="seats" radius={[4, 4, 0, 0]}>
                  {seatData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Seat Distribution Pie */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Seat Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                  labelLine={false}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: "8px", fontSize: 13 }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Regional Turnout */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-base">Voter Turnout by Region</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={turnoutData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: "8px", fontSize: 13 }}
                  formatter={(value: number) => [`${value}%`, "Turnout"]}
                />
                <Bar dataKey="turnout" radius={[4, 4, 0, 0]}>
                  {turnoutData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import type { CandidateResult } from "@/lib/mock-data"

interface CandidateChartProps {
  candidates: CandidateResult[]
}

export function CandidateChart({ candidates }: CandidateChartProps) {
  const chartData = candidates.map((c) => ({
    name: c.name.split(" ").slice(0, 2).join(" "),
    votes: c.votePercent,
    color: c.partyColor,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Presidential Vote Share (%)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 20, left: 100, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis type="number" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} domain={[0, 40]} tickFormatter={(v) => `${v}%`} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} width={100} />
              <Tooltip
                contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: "8px", fontSize: 13 }}
                formatter={(value: number) => [`${value}%`, "Vote Share"]}
              />
              <Bar dataKey="votes" radius={[0, 4, 4, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area,
} from "recharts"

interface HistoricalChartsProps {
  turnoutData: { year: number; turnout: number }[]
}

export function HistoricalCharts({ turnoutData }: HistoricalChartsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Voter Turnout Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={turnoutData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} domain={[30, 80]} tickFormatter={(v) => `${v}%`} />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: "8px", fontSize: 13 }}
                  formatter={(value: number) => [`${value}%`, "Turnout"]}
                />
                <Line type="monotone" dataKey="turnout" stroke="#418FDE" strokeWidth={3} dot={{ r: 5, fill: "#418FDE" }} activeDot={{ r: 7 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Participation Growth</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={turnoutData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} domain={[30, 80]} tickFormatter={(v) => `${v}%`} />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: "8px", fontSize: 13 }}
                  formatter={(value: number) => [`${value}%`, "Turnout"]}
                />
                <defs>
                  <linearGradient id="turnoutGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#418FDE" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#418FDE" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="turnout" stroke="#418FDE" strokeWidth={2} fill="url(#turnoutGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

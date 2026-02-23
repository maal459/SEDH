import type { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { SectionHeader } from "@/components/shared/section-header"
import { ELECTION_CYCLES, HISTORICAL_TURNOUT } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { HistoricalCharts } from "@/components/elections/historical-charts"

export const metadata: Metadata = {
  title: "Historical Elections",
  description: "Historical election data and trend analysis for Somalia from 2012 to 2024.",
}

export default function HistoricalPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: "Elections", href: "/elections" }, { label: "Historical" }]} />

      <SectionHeader
        title="Historical Elections"
        description="Compare election cycles from 2012 to 2024 with trend analysis, turnout data, and cycle-by-cycle breakdowns."
        badge="Historical"
        badgeColor="bg-elections/10 text-elections"
      />

      <HistoricalCharts turnoutData={HISTORICAL_TURNOUT} />

      {/* Election cycles comparison table */}
      <div className="mt-8">
        <h2 className="mb-4 text-lg font-semibold text-foreground">Election Cycle Comparison</h2>
        <Card>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground">Year</th>
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground">Type</th>
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground text-right">Registered Voters</th>
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground text-right">Votes Cast</th>
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground text-right">Turnout</th>
                    <th className="pb-3 font-semibold text-muted-foreground text-right">Seats</th>
                  </tr>
                </thead>
                <tbody>
                  {ELECTION_CYCLES.map((cycle) => (
                    <tr key={cycle.id} className="border-b border-border/50 last:border-0">
                      <td className="py-3 pr-4 font-medium text-foreground">{cycle.year}</td>
                      <td className="py-3 pr-4 text-foreground">{cycle.type}</td>
                      <td className="py-3 pr-4 text-right text-foreground">{cycle.totalVoters.toLocaleString()}</td>
                      <td className="py-3 pr-4 text-right text-foreground">{cycle.totalVotesCast.toLocaleString()}</td>
                      <td className="py-3 pr-4 text-right text-foreground">{cycle.turnoutPercent}%</td>
                      <td className="py-3 text-right text-foreground">{cycle.seats}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

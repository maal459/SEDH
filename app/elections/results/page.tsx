import type { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { SectionHeader } from "@/components/shared/section-header"
import { ELECTION_RESULTS_2024, REGION_RESULTS_2024 } from "@/lib/mock-data"
import { ResultsCharts } from "@/components/elections/results-charts"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Election Results",
  description: "2024 Somalia election results with interactive charts showing party performance and regional breakdowns.",
}

export default function ResultsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: "Elections", href: "/elections" }, { label: "Results" }]} />

      <SectionHeader
        title="2024 Election Results"
        description="Comprehensive results from the 2024 parliamentary elections showing party performance, seat distribution, and regional breakdowns."
        badge="Results"
        badgeColor="bg-elections/10 text-elections"
      />

      <ResultsCharts
        partyResults={ELECTION_RESULTS_2024}
        regionResults={REGION_RESULTS_2024}
      />

      {/* Detailed Results Table */}
      <div className="mt-8">
        <h2 className="mb-4 text-lg font-semibold text-foreground">Party Results Breakdown</h2>
        <Card>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground">Party</th>
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground text-right">Seats Won</th>
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground text-right">Votes Received</th>
                    <th className="pb-3 font-semibold text-muted-foreground text-right">Vote %</th>
                  </tr>
                </thead>
                <tbody>
                  {ELECTION_RESULTS_2024.map((result) => (
                    <tr key={result.partyId} className="border-b border-border/50 last:border-0">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="size-3 rounded-full" style={{ backgroundColor: result.color }} />
                          <span className="font-medium text-foreground">{result.partyName}</span>
                          <span className="text-xs text-muted-foreground">({result.abbr})</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-right font-semibold text-foreground">{result.seatsWon}</td>
                      <td className="py-3 pr-4 text-right text-foreground">{result.votesReceived.toLocaleString()}</td>
                      <td className="py-3 text-right text-foreground">{result.votePercent}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Regional Breakdown */}
      <div className="mt-8">
        <h2 className="mb-4 text-lg font-semibold text-foreground">Regional Breakdown</h2>
        <Card>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground">Region</th>
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground text-right">Registered Voters</th>
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground text-right">Votes Cast</th>
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground text-right">Turnout</th>
                    <th className="pb-3 font-semibold text-muted-foreground">Leading Party</th>
                  </tr>
                </thead>
                <tbody>
                  {REGION_RESULTS_2024.map((result) => (
                    <tr key={result.region} className="border-b border-border/50 last:border-0">
                      <td className="py-3 pr-4 font-medium text-foreground">{result.region}</td>
                      <td className="py-3 pr-4 text-right text-foreground">{result.totalVoters.toLocaleString()}</td>
                      <td className="py-3 pr-4 text-right text-foreground">{result.votesCast.toLocaleString()}</td>
                      <td className="py-3 pr-4 text-right text-foreground">{result.turnout}%</td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <div className="size-3 rounded-full" style={{ backgroundColor: result.leadingPartyColor }} />
                          <span className="text-foreground">{result.leadingParty}</span>
                        </div>
                      </td>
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

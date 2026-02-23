import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { SectionHeader } from "@/components/shared/section-header"
import { CANDIDATE_RESULTS } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CandidateChart } from "@/components/elections/candidate-chart"

export const metadata: Metadata = {
  title: "Candidate Performance",
  description: "2024 presidential candidate performance comparison and vote share analysis.",
}

export default function CandidatesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: "Elections", href: "/elections" }, { label: "Candidates" }]} />

      <SectionHeader
        title="Candidate Performance"
        description="Presidential candidate results, vote share analysis, and comparative performance data for the 2024 election."
        badge="Candidates"
        badgeColor="bg-elections/10 text-elections"
      />

      <CandidateChart candidates={CANDIDATE_RESULTS} />

      {/* Candidate cards */}
      <div className="mt-8">
        <h2 className="mb-4 text-lg font-semibold text-foreground">2024 Presidential Candidates</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CANDIDATE_RESULTS.map((candidate) => (
            <Card key={candidate.id} className={candidate.won ? "border-primary/30 ring-1 ring-primary/10" : ""}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base">{candidate.name}</CardTitle>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="size-2.5 rounded-full" style={{ backgroundColor: candidate.partyColor }} />
                      <span className="text-xs text-muted-foreground">{candidate.party}</span>
                      <span className="text-xs text-muted-foreground">- {candidate.region}</span>
                    </div>
                  </div>
                  {candidate.won && (
                    <Badge className="bg-emerald-100 text-emerald-700">Winner</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-2xl font-bold text-foreground">{candidate.votePercent}%</p>
                    <p className="text-xs text-muted-foreground">{candidate.votesReceived.toLocaleString()} votes</p>
                  </div>
                  <div className="h-2 w-24 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${candidate.votePercent * 2.8}%`, backgroundColor: candidate.partyColor }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

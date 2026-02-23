import type { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { SectionHeader } from "@/components/shared/section-header"
import { StatCard } from "@/components/shared/stat-card"
import { VOTER_DEMOGRAPHICS, ELECTION_CYCLES, REGION_RESULTS_2024 } from "@/lib/mock-data"
import { Users, UserCheck, TrendingUp } from "lucide-react"
import { VoterCharts } from "@/components/elections/voter-charts"

export const metadata: Metadata = {
  title: "Voter Data",
  description: "Voter demographics, registration statistics, and turnout analysis for Somalia elections.",
}

export default function VotersPage() {
  const latest = ELECTION_CYCLES[0]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: "Elections", href: "/elections" }, { label: "Voter Data" }]} />

      <SectionHeader
        title="Voter Data & Demographics"
        description="Detailed voter registration statistics, demographic breakdowns, and turnout analysis across all federal member states."
        badge="Voter Data"
        badgeColor="bg-elections/10 text-elections"
      />

      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Registered Voters"
          value={latest.totalVoters}
          icon={Users}
          description="2024 cycle"
        />
        <StatCard
          title="Votes Cast"
          value={latest.totalVotesCast}
          icon={UserCheck}
          description="2024 parliamentary"
        />
        <StatCard
          title="Turnout Rate"
          value={`${latest.turnoutPercent}%`}
          icon={TrendingUp}
          trend={{ value: 10, label: "vs 2020" }}
        />
      </div>

      <VoterCharts
        demographics={VOTER_DEMOGRAPHICS}
        regionResults={REGION_RESULTS_2024}
      />
    </div>
  )
}

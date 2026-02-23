import Link from "next/link"
import type { Metadata } from "next"
import { BarChart3, History, Users, UserCheck, AlertTriangle, ArrowRight, Vote } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { SectionHeader } from "@/components/shared/section-header"
import { StatCard } from "@/components/shared/stat-card"
import { ELECTION_CYCLES, SITE_STATS } from "@/lib/mock-data"

export const metadata: Metadata = {
  title: "Election Repository",
  description: "Comprehensive election data including results, historical trends, voter demographics, and candidate performance for Somalia.",
}

const SUB_SECTIONS = [
  {
    title: "Election Results",
    description: "2024 parliamentary and presidential results by region and party with interactive charts.",
    href: "/elections/results",
    icon: BarChart3,
  },
  {
    title: "Historical Elections",
    description: "Compare election cycles from 2012 to 2024 with trend analysis and turnout data.",
    href: "/elections/historical",
    icon: History,
  },
  {
    title: "Voter Data",
    description: "Voter demographics, registration statistics, turnout rates, and gender breakdown.",
    href: "/elections/voters",
    icon: Users,
  },
  {
    title: "Candidate Performance",
    description: "Candidate results, vote share analysis, and comparative performance data.",
    href: "/elections/candidates",
    icon: UserCheck,
  },
  {
    title: "Incidents & Disputes",
    description: "Election-related incidents, legal disputes, and resolution tracking.",
    href: "/elections/incidents",
    icon: AlertTriangle,
  },
]

export default function ElectionsPage() {
  const latestElection = ELECTION_CYCLES[0]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: "Elections" }]} />

      <SectionHeader
        title="Election Repository"
        description="Comprehensive election data covering results, historical trends, voter demographics, candidate performance, and incident tracking across all federal member states."
        badge="Elections"
        badgeColor="bg-elections/10 text-elections"
      />

      {/* Quick Stats */}
      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Election Cycles"
          value={SITE_STATS.totalElections}
          icon={Vote}
          description="2012 - 2024"
        />
        <StatCard
          title="Registered Voters (2024)"
          value={latestElection.totalVoters}
          icon={Users}
          description="Across all regions"
        />
        <StatCard
          title="Voter Turnout (2024)"
          value={`${latestElection.turnoutPercent}%`}
          icon={BarChart3}
          trend={{ value: 10, label: "vs 2020" }}
        />
        <StatCard
          title="Registered Candidates"
          value={latestElection.registeredCandidates}
          icon={UserCheck}
          description="2024 parliamentary"
        />
      </div>

      {/* Sub-sections */}
      <div className="mb-10">
        <h2 className="mb-4 text-lg font-semibold text-foreground">Explore Election Data</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SUB_SECTIONS.map((section) => (
            <Link key={section.href} href={section.href} className="group">
              <Card className="h-full transition-all hover:border-primary/30 hover:shadow-md">
                <CardHeader>
                  <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-elections/10">
                    <section.icon className="size-5 text-elections" />
                  </div>
                  <CardTitle className="flex items-center gap-2 text-base group-hover:text-primary">
                    {section.title}
                    <ArrowRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </CardTitle>
                  <CardDescription>{section.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Elections Table */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-foreground">Recent Election Cycles</h2>
        <Card>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground">Year</th>
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground">Type</th>
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground">Status</th>
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground text-right">Registered Voters</th>
                    <th className="pb-3 pr-4 font-semibold text-muted-foreground text-right">Turnout</th>
                    <th className="pb-3 font-semibold text-muted-foreground text-right">Candidates</th>
                  </tr>
                </thead>
                <tbody>
                  {ELECTION_CYCLES.map((cycle) => (
                    <tr key={cycle.id} className="border-b border-border/50 last:border-0">
                      <td className="py-3 pr-4 font-medium text-foreground">{cycle.year}</td>
                      <td className="py-3 pr-4 text-foreground">{cycle.type}</td>
                      <td className="py-3 pr-4">
                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                          cycle.status === "Completed" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                        }`}>
                          {cycle.status}
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-right text-foreground">{cycle.totalVoters.toLocaleString()}</td>
                      <td className="py-3 pr-4 text-right text-foreground">{cycle.turnoutPercent}%</td>
                      <td className="py-3 text-right text-foreground">{cycle.registeredCandidates}</td>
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

import Link from "next/link"
import {
  Vote,
  Users,
  ClipboardCheck,
  Scale,
  FileText,
  Phone,
  ArrowRight,
  TrendingUp,
  BarChart3,
  UserCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { StatCard } from "@/components/shared/stat-card"
import { SITE_STATS, FEATURED_UPDATES, REGION_RESULTS_2024 } from "@/lib/mock-data"
import { HomeChart } from "@/components/home/home-chart"

const MODULE_CARDS = [
  {
    title: "Election Repository",
    description: "Comprehensive election results, historical data, voter demographics, and candidate performance.",
    href: "/elections",
    icon: Vote,
    color: "bg-[oklch(0.58_0.16_240)]/10 text-[oklch(0.58_0.16_240)]",
  },
  {
    title: "Government Profiles",
    description: "Detailed profiles of elected officials including their terms, initiatives, and contact information.",
    href: "/profiles",
    icon: Users,
    color: "bg-[oklch(0.60_0.14_175)]/10 text-[oklch(0.60_0.14_175)]",
  },
  {
    title: "Promise Tracker",
    description: "Track government commitments with real-time progress updates and accountability metrics.",
    href: "/promises",
    icon: ClipboardCheck,
    color: "bg-[oklch(0.65_0.17_85)]/10 text-[oklch(0.65_0.17_85)]",
  },
  {
    title: "Policy & Legal",
    description: "Laws, regulations, electoral procedures, timelines, and civic education resources.",
    href: "/policy",
    icon: Scale,
    color: "bg-[oklch(0.55_0.18_265)]/10 text-[oklch(0.55_0.18_265)]",
  },
  {
    title: "Reports & Media",
    description: "Analysis reports, observer mission findings, and statistical publications for download.",
    href: "/reports",
    icon: FileText,
    color: "bg-[oklch(0.60_0.16_155)]/10 text-[oklch(0.60_0.16_155)]",
  },
  {
    title: "Contact Us",
    description: "Get in touch with our team, submit feedback, or explore partnership opportunities.",
    href: "/contact",
    icon: Phone,
    color: "bg-muted text-muted-foreground",
  },
]

const MODULE_COLORS: Record<string, string> = {
  elections: "bg-[oklch(0.58_0.16_240)]/10 text-[oklch(0.58_0.16_240)]",
  profiles: "bg-[oklch(0.60_0.14_175)]/10 text-[oklch(0.60_0.14_175)]",
  promises: "bg-[oklch(0.65_0.17_85)]/10 text-[oklch(0.65_0.17_85)]",
  reports: "bg-[oklch(0.60_0.16_155)]/10 text-[oklch(0.60_0.16_155)]",
}

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_oklch(0.65_0.16_240)_0%,_transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="max-w-2xl">
            <Badge className="mb-4 border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground">
              Transparency & Accountability
            </Badge>
            <h1 className="text-balance text-3xl font-bold tracking-tight text-primary-foreground md:text-5xl">
              Somalia Elections Data Hub
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/80 md:text-lg">
              An independent, non-partisan platform providing comprehensive election data, 
              government accountability tracking, and civic education resources for Somalia.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="secondary" className="font-semibold">
                <Link href="/elections">
                  Explore Elections
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="border border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <Link href="/profiles">View Profiles</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="mx-auto -mt-8 max-w-7xl px-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Elections Tracked"
            value={SITE_STATS.totalElections}
            icon={Vote}
            description="Federal & regional"
          />
          <StatCard
            title="Registered Voters"
            value={SITE_STATS.registeredVoters}
            icon={Users}
            description="2024 cycle"
            trend={{ value: 12, label: "vs 2020" }}
          />
          <StatCard
            title="Elected Officials"
            value={SITE_STATS.electedOfficials}
            icon={UserCheck}
            description="Active profiles"
          />
          <StatCard
            title="Tracked Promises"
            value={SITE_STATS.trackedPromises}
            icon={ClipboardCheck}
            description="Across all sectors"
          />
        </div>
      </section>

      {/* Module Quick Links */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 text-center">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground">
            Explore the Data Hub
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Comprehensive tools for election data, government accountability, and civic engagement
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULE_CARDS.map((mod) => (
            <Link key={mod.href} href={mod.href} className="group">
              <Card className="h-full transition-all hover:border-primary/30 hover:shadow-md">
                <CardHeader>
                  <div className={`mb-2 flex size-10 items-center justify-center rounded-lg ${mod.color}`}>
                    <mod.icon className="size-5" />
                  </div>
                  <CardTitle className="text-base group-hover:text-primary">{mod.title}</CardTitle>
                  <CardDescription className="text-sm">{mod.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Updates + Chart */}
      <section className="bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Updates */}
            <div className="lg:col-span-2">
              <h2 className="mb-6 text-xl font-bold tracking-tight text-foreground">Latest Updates</h2>
              <div className="flex flex-col gap-3">
                {FEATURED_UPDATES.map((update) => (
                  <Card key={update.id} className="py-4">
                    <CardContent className="pt-0">
                      <div className="flex items-start gap-3">
                        <Badge variant="outline" className={`mt-0.5 shrink-0 text-[10px] ${MODULE_COLORS[update.module] || ""}`}>
                          {update.module}
                        </Badge>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground">{update.title}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{update.description}</p>
                          <p className="mt-1.5 text-[11px] text-muted-foreground/70">{new Date(update.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Chart */}
            <div className="lg:col-span-3">
              <h2 className="mb-6 text-xl font-bold tracking-tight text-foreground">2024 Voter Turnout by Region</h2>
              <Card>
                <CardContent>
                  <HomeChart data={REGION_RESULTS_2024} />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <Card className="overflow-hidden bg-primary text-primary-foreground">
          <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
            <TrendingUp className="size-10 text-primary-foreground/80" />
            <h2 className="text-balance text-xl font-bold text-primary-foreground md:text-2xl">
              Stay Informed, Stay Engaged
            </h2>
            <p className="max-w-lg text-sm text-primary-foreground/80">
              Access the latest election data, track government promises, and participate in building a more transparent Somalia.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="secondary" size="lg">
                <Link href="/promises">Track Promises</Link>
              </Button>
              <Button asChild variant="ghost" size="lg" className="border border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <Link href="/reports">View Reports</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

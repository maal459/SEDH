import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { SectionHeader } from "@/components/shared/section-header"
import { StatCard } from "@/components/shared/stat-card"
import { PROMISES, SECTORS } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ClipboardCheck, CheckCircle2, Clock, AlertCircle, CircleDashed, User } from "lucide-react"
import { PromisesDashboard } from "@/components/promises/promises-dashboard"

export const metadata: Metadata = {
  title: "Promise Tracker",
  description: "Track government commitments with real-time progress updates, status tracking, and accountability metrics.",
}

const STATUS_COLORS: Record<string, string> = {
  "Not Started": "bg-muted text-muted-foreground",
  "In Progress": "bg-blue-100 text-blue-700",
  Completed: "bg-emerald-100 text-emerald-700",
  Delayed: "bg-red-100 text-red-700",
}

const STATUS_ICONS: Record<string, typeof ClipboardCheck> = {
  "Not Started": CircleDashed,
  "In Progress": Clock,
  Completed: CheckCircle2,
  Delayed: AlertCircle,
}

export default function PromisesPage() {
  const total = PROMISES.length
  const completed = PROMISES.filter((p) => p.status === "Completed").length
  const inProgress = PROMISES.filter((p) => p.status === "In Progress").length
  const delayed = PROMISES.filter((p) => p.status === "Delayed").length
  const notStarted = PROMISES.filter((p) => p.status === "Not Started").length
  const avgProgress = Math.round(PROMISES.reduce((acc, p) => acc + p.progress, 0) / total)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: "Promise Tracker" }]} />

      <SectionHeader
        title="Promise Tracker"
        description="Track government commitments across all sectors with real-time progress updates, evidence of action, and accountability metrics."
        badge="Promise Tracker"
        badgeColor="bg-promises/10 text-promises"
      />

      {/* Stats */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard title="Total Promises" value={total} icon={ClipboardCheck} />
        <StatCard title="Completed" value={completed} icon={CheckCircle2} description={`${Math.round((completed / total) * 100)}% completion`} />
        <StatCard title="In Progress" value={inProgress} icon={Clock} />
        <StatCard title="Delayed" value={delayed} icon={AlertCircle} />
        <StatCard title="Avg. Progress" value={`${avgProgress}%`} icon={ClipboardCheck} />
      </div>

      <PromisesDashboard promises={PROMISES} sectors={[...SECTORS]} />

      {/* Promise List */}
      <div className="mt-10">
        <h2 className="mb-4 text-lg font-semibold text-foreground">All Tracked Promises</h2>
        <div className="flex flex-col gap-4">
          {PROMISES.map((promise) => {
            const StatusIcon = STATUS_ICONS[promise.status] || ClipboardCheck
            return (
              <Card key={promise.id}>
                <CardHeader>
                  <div className="flex flex-wrap items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-promises/10">
                      <StatusIcon className="size-4 text-promises" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <CardTitle className="text-base">{promise.title}</CardTitle>
                      <p className="mt-1 text-sm text-muted-foreground">{promise.description}</p>
                    </div>
                    <Badge className={`shrink-0 ${STATUS_COLORS[promise.status]}`}>
                      {promise.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="mb-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <Link href={`/profiles/${promise.officialId}`} className="flex items-center gap-1 transition-colors hover:text-primary">
                      <User className="size-3" />
                      {promise.officialName}
                    </Link>
                    <span>Sector: <span className="font-medium text-foreground">{promise.sector}</span></span>
                    <span>Region: <span className="font-medium text-foreground">{promise.region}</span></span>
                    <span>Deadline: <span className="font-medium text-foreground">{new Date(promise.deadline).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span></span>
                  </div>
                  <div className="mb-2">
                    <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                      <span>Progress</span>
                      <span className="font-medium text-foreground">{promise.progress}%</span>
                    </div>
                    <Progress value={promise.progress} className="h-2" />
                  </div>
                  {promise.evidence && (
                    <p className="mt-2 rounded-md bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">Evidence:</span> {promise.evidence}
                    </p>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}

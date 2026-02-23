import type { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { SectionHeader } from "@/components/shared/section-header"
import { StatCard } from "@/components/shared/stat-card"
import { INCIDENTS } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, ShieldAlert, Scale, Wrench } from "lucide-react"

export const metadata: Metadata = {
  title: "Incidents & Disputes",
  description: "Election-related incidents, security events, and legal disputes from the 2024 Somalia elections.",
}

const SEVERITY_COLORS: Record<string, string> = {
  Low: "bg-emerald-100 text-emerald-700",
  Medium: "bg-amber-100 text-amber-700",
  High: "bg-red-100 text-red-700",
  Critical: "bg-red-200 text-red-900",
}

const STATUS_COLORS: Record<string, string> = {
  Resolved: "bg-emerald-100 text-emerald-700",
  "Under Investigation": "bg-amber-100 text-amber-700",
  Pending: "bg-muted text-muted-foreground",
}

const TYPE_ICONS: Record<string, typeof AlertTriangle> = {
  Security: ShieldAlert,
  Legal: Scale,
  Procedural: AlertTriangle,
  Logistical: Wrench,
}

export default function IncidentsPage() {
  const totalIncidents = INCIDENTS.length
  const highSeverity = INCIDENTS.filter((i) => i.severity === "High" || i.severity === "Critical").length
  const resolved = INCIDENTS.filter((i) => i.status === "Resolved").length

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: "Elections", href: "/elections" }, { label: "Incidents" }]} />

      <SectionHeader
        title="Incidents & Disputes"
        description="Election-related incidents, security events, procedural issues, and legal disputes with status tracking."
        badge="Incidents"
        badgeColor="bg-destructive/10 text-destructive"
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <StatCard title="Total Incidents" value={totalIncidents} icon={AlertTriangle} />
        <StatCard title="High Severity" value={highSeverity} icon={ShieldAlert} description="High or Critical" />
        <StatCard title="Resolved" value={`${resolved}/${totalIncidents}`} icon={Scale} description={`${Math.round((resolved / totalIncidents) * 100)}% resolution rate`} />
      </div>

      <div className="flex flex-col gap-4">
        {INCIDENTS.map((incident) => {
          const TypeIcon = TYPE_ICONS[incident.type] || AlertTriangle
          return (
            <Card key={incident.id}>
              <CardHeader>
                <div className="flex flex-wrap items-start gap-2">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10">
                    <TypeIcon className="size-4 text-destructive" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <CardTitle className="text-base">{incident.title}</CardTitle>
                    <CardDescription className="mt-1">{incident.description}</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={SEVERITY_COLORS[incident.severity]}>{incident.severity}</Badge>
                    <Badge className={STATUS_COLORS[incident.status]}>{incident.status}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <span>Region: <span className="font-medium text-foreground">{incident.region}</span></span>
                  <span>Type: <span className="font-medium text-foreground">{incident.type}</span></span>
                  <span>Date: <span className="font-medium text-foreground">{new Date(incident.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span></span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

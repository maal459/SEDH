import type { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { SectionHeader } from "@/components/shared/section-header"
import { StatCard } from "@/components/shared/stat-card"
import { REPORTS } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  FileText,
  Download,
  BarChart3,
  Eye,
  ClipboardList,
  BookOpen,
  Calendar,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Reports & Publications",
  description:
    "Access official reports, analyses, observer mission findings, and statistical publications from the Somalia Elections Data Hub.",
}

const TYPE_ICONS: Record<string, typeof FileText> = {
  Analysis: BarChart3,
  "Observer Report": Eye,
  Statistical: ClipboardList,
  "Policy Brief": FileText,
  "Annual Report": BookOpen,
}

const TYPE_BADGE: Record<string, string> = {
  Analysis: "bg-blue-100 text-blue-700",
  "Observer Report": "bg-teal-100 text-teal-700",
  Statistical: "bg-amber-100 text-amber-700",
  "Policy Brief": "bg-indigo-100 text-indigo-700",
  "Annual Report": "bg-emerald-100 text-emerald-700",
}

export default function ReportsPage() {
  const totalReports = REPORTS.length
  const totalPages = REPORTS.reduce((acc, r) => acc + r.pages, 0)
  const types = [...new Set(REPORTS.map((r) => r.type))].length

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: "Reports & Publications" }]} />

      <SectionHeader
        title="Reports & Publications"
        description="Access official reports, analyses, observer mission findings, and statistical publications."
        badge="Reports"
        badgeColor="bg-reports/10 text-reports"
      />

      {/* Stats */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Reports" value={totalReports} icon={FileText} />
        <StatCard title="Total Pages" value={totalPages} icon={BookOpen} />
        <StatCard title="Report Types" value={types} icon={BarChart3} />
        <StatCard
          title="Latest"
          value={new Date(REPORTS.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0].date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
          icon={Calendar}
        />
      </div>

      {/* Report Cards */}
      <div className="flex flex-col gap-4">
        {REPORTS.map((report) => {
          const TypeIcon = TYPE_ICONS[report.type] || FileText
          return (
            <Card key={report.id} className="transition-shadow hover:shadow-md">
              <CardHeader>
                <div className="flex flex-wrap items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-reports/10">
                    <TypeIcon className="size-5 text-reports" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <CardTitle className="text-base">{report.title}</CardTitle>
                    <p className="mt-1 text-sm text-muted-foreground">{report.summary}</p>
                  </div>
                  <Badge className={`shrink-0 ${TYPE_BADGE[report.type]}`}>{report.type}</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span>
                      Topic: <span className="font-medium text-foreground">{report.topic}</span>
                    </span>
                    <span>
                      Date:{" "}
                      <span className="font-medium text-foreground">
                        {new Date(report.date).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </span>
                    <span>
                      Pages: <span className="font-medium text-foreground">{report.pages}</span>
                    </span>
                  </div>
                  <Button variant="outline" size="sm" className="gap-1.5">
                    <Download className="size-3.5" />
                    Download PDF
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

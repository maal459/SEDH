import type { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { SectionHeader } from "@/components/shared/section-header"
import { StatCard } from "@/components/shared/stat-card"
import { POLICY_DOCUMENTS, TIMELINE_EVENTS, CIVIC_EDUCATION } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Scale,
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  GraduationCap,
  Landmark,
  ScrollText,
  Gavel,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Policy & Legal Frameworks",
  description:
    "Explore Somalia's electoral laws, constitutional provisions, policy documents, and civic education resources.",
}

const TYPE_ICONS: Record<string, typeof Scale> = {
  Law: Scale,
  Regulation: ScrollText,
  Amendment: Gavel,
  Bill: FileText,
}

const STATUS_BADGE: Record<string, string> = {
  Active: "bg-emerald-100 text-emerald-700",
  Pending: "bg-amber-100 text-amber-700",
  Repealed: "bg-red-100 text-red-700",
}

const EVENT_COLORS: Record<string, string> = {
  Election: "bg-elections",
  Reform: "bg-promises",
  Legislation: "bg-policy",
  Milestone: "bg-profiles",
}

export default function PolicyPage() {
  const activeLaws = POLICY_DOCUMENTS.filter((d) => d.status === "Active").length
  const pendingBills = POLICY_DOCUMENTS.filter((d) => d.status === "Pending").length

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: "Policy & Legal" }]} />

      <SectionHeader
        title="Policy & Legal Frameworks"
        description="Explore Somalia's electoral laws, constitutional provisions, regulatory frameworks, and civic education resources."
        badge="Policy & Legal"
        badgeColor="bg-policy/10 text-policy"
      />

      {/* Stats */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Documents" value={POLICY_DOCUMENTS.length} icon={FileText} />
        <StatCard title="Active Laws" value={activeLaws} icon={CheckCircle2} />
        <StatCard title="Pending Bills" value={pendingBills} icon={AlertCircle} />
        <StatCard title="Civic Guides" value={CIVIC_EDUCATION.length} icon={GraduationCap} />
      </div>

      <Tabs defaultValue="documents" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="documents">Legal Documents</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="civic">Civic Education</TabsTrigger>
        </TabsList>

        {/* Legal Documents Tab */}
        <TabsContent value="documents">
          <div className="flex flex-col gap-4">
            {POLICY_DOCUMENTS.map((doc) => {
              const TypeIcon = TYPE_ICONS[doc.type] || FileText
              return (
                <Card key={doc.id}>
                  <CardHeader>
                    <div className="flex flex-wrap items-start gap-3">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-policy/10">
                        <TypeIcon className="size-4 text-policy" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <CardTitle className="text-base">{doc.title}</CardTitle>
                        <p className="mt-1 text-sm text-muted-foreground">{doc.summary}</p>
                      </div>
                      <div className="flex shrink-0 gap-2">
                        <Badge variant="outline">{doc.type}</Badge>
                        <Badge className={STATUS_BADGE[doc.status]}>{doc.status}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <span>
                        Category: <span className="font-medium text-foreground">{doc.category}</span>
                      </span>
                      <span>
                        Date:{" "}
                        <span className="font-medium text-foreground">
                          {new Date(doc.dateEnacted).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        {/* Timeline Tab */}
        <TabsContent value="timeline">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Key Events Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative ml-4 border-l-2 border-border pl-6">
                {TIMELINE_EVENTS.map((event, i) => (
                  <div key={event.id} className={`relative pb-8 ${i === TIMELINE_EVENTS.length - 1 ? "pb-0" : ""}`}>
                    <div
                      className={`absolute -left-[31px] flex size-4 items-center justify-center rounded-full ${EVENT_COLORS[event.type]} ring-4 ring-background`}
                    />
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-medium text-muted-foreground">
                          {new Date(event.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                        <Badge variant="outline" className="text-[10px]">
                          {event.type}
                        </Badge>
                      </div>
                      <h3 className="text-sm font-semibold text-foreground">{event.title}</h3>
                      <p className="text-sm text-muted-foreground">{event.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Civic Education Tab */}
        <TabsContent value="civic">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CIVIC_EDUCATION.map((item) => (
              <Card key={item.id} className="transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      {item.category === "Voting" ? (
                        <CheckCircle2 className="size-4 text-primary" />
                      ) : item.category === "Governance" ? (
                        <Landmark className="size-4 text-primary" />
                      ) : item.category === "Legislation" ? (
                        <Scale className="size-4 text-primary" />
                      ) : (
                        <GraduationCap className="size-4 text-primary" />
                      )}
                    </div>
                    <div>
                      <CardTitle className="text-base">{item.title}</CardTitle>
                      <Badge variant="outline" className="mt-1.5 text-[10px]">
                        {item.category}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

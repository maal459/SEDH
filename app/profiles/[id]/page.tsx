import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { OFFICIALS, PROMISES } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { User, Mail, ArrowRight, Calendar, MapPin, Briefcase } from "lucide-react"

interface ProfilePageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: ProfilePageProps): Promise<Metadata> {
  const { id } = await params
  const official = OFFICIALS.find((o) => o.id === id)
  if (!official) return { title: "Official Not Found" }
  return {
    title: official.name,
    description: `Profile of ${official.name}, ${official.position} of Somalia.`,
  }
}

export function generateStaticParams() {
  return OFFICIALS.map((o) => ({ id: o.id }))
}

const STATUS_COLORS: Record<string, string> = {
  "Not Started": "bg-muted text-muted-foreground",
  "In Progress": "bg-blue-100 text-blue-700",
  Completed: "bg-emerald-100 text-emerald-700",
  Delayed: "bg-red-100 text-red-700",
}

export default async function ProfileDetailPage({ params }: ProfilePageProps) {
  const { id } = await params
  const official = OFFICIALS.find((o) => o.id === id)
  if (!official) notFound()

  const linkedPromises = PROMISES.filter((p) => p.officialId === official.id)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: "Profiles", href: "/profiles" }, { label: official.name }]} />

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Profile Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="flex flex-col items-center pt-6 text-center">
              <div className="flex size-24 items-center justify-center rounded-full bg-muted">
                <User className="size-12 text-muted-foreground" />
              </div>
              <h1 className="mt-4 text-xl font-bold text-foreground">{official.name}</h1>
              <p className="mt-1 text-sm text-muted-foreground">{official.position}</p>

              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <Badge variant="outline" className="text-xs">
                  <span className="mr-1 inline-block size-2 rounded-full" style={{ backgroundColor: official.partyColor }} />
                  {official.party}
                </Badge>
                <Badge variant="outline" className="text-xs">{official.gender}</Badge>
              </div>

              <div className="mt-6 w-full border-t border-border pt-4">
                <div className="flex flex-col gap-3 text-left text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="size-4 shrink-0" />
                    <span>{official.region}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="size-4 shrink-0" />
                    <span>Term: {official.termStart} - {official.termEnd}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="size-4 shrink-0" />
                    <span className="truncate">{official.contactEmail}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Bio */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-base">Biography</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm leading-relaxed text-muted-foreground">{official.bio}</p>
            </CardContent>
          </Card>

          {/* Key Initiatives */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-base">Key Initiatives</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-wrap gap-2">
                {official.initiatives.map((initiative) => (
                  <Badge key={initiative} variant="secondary" className="text-xs">
                    <Briefcase className="mr-1 size-3" />
                    {initiative}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Linked Promises */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Tracked Promises ({linkedPromises.length})</CardTitle>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/promises">
                    View All <ArrowRight className="ml-1 size-3.5" />
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              {linkedPromises.length === 0 ? (
                <p className="text-sm text-muted-foreground">No tracked promises for this official.</p>
              ) : (
                <div className="flex flex-col gap-4">
                  {linkedPromises.map((promise) => (
                    <div key={promise.id} className="rounded-lg border border-border p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-foreground">{promise.title}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{promise.sector} - {promise.region}</p>
                        </div>
                        <Badge className={`shrink-0 text-[10px] ${STATUS_COLORS[promise.status]}`}>
                          {promise.status}
                        </Badge>
                      </div>
                      <div className="mt-3">
                        <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                          <span>Progress</span>
                          <span>{promise.progress}%</span>
                        </div>
                        <Progress value={promise.progress} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { SectionHeader } from "@/components/shared/section-header"
import { OFFICIALS } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ProfilesDashboard } from "@/components/profiles/profiles-dashboard"
import { User, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Government Profiles",
  description: "Profiles of Somalia's elected officials with their positions, terms, initiatives, and accountability data.",
}

export default function ProfilesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: "Government Profiles" }]} />

      <SectionHeader
        title="Government Profiles"
        description="Detailed profiles of elected officials including their positions, regions, party affiliations, terms of office, key initiatives, and linked promises."
        badge="Profiles"
        badgeColor="bg-profiles/10 text-profiles"
      />

      <ProfilesDashboard officials={OFFICIALS} />

      <div className="mt-10">
        <h2 className="mb-4 text-lg font-semibold text-foreground">All Officials</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OFFICIALS.map((official) => (
            <Link key={official.id} href={`/profiles/${official.id}`} className="group">
              <Card className="h-full transition-all hover:border-primary/30 hover:shadow-md">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-muted">
                      <User className="size-6 text-muted-foreground" />
                    </div>
                    <div className="min-w-0">
                      <CardTitle className="text-base group-hover:text-primary">
                        {official.name}
                        <ArrowRight className="ml-1 inline size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                      </CardTitle>
                      <p className="mt-0.5 text-sm text-muted-foreground">{official.position}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="text-xs">
                      <span className="mr-1 inline-block size-2 rounded-full" style={{ backgroundColor: official.partyColor }} />
                      {official.party}
                    </Badge>
                    <Badge variant="outline" className="text-xs">{official.region}</Badge>
                    <Badge variant="outline" className="text-xs">{official.gender}</Badge>
                  </div>
                  <div className="mt-3 text-xs text-muted-foreground">
                    Term: {official.termStart} - {official.termEnd}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

import type { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Target,
  Eye,
  Shield,
  Users,
  Globe,
  BookOpen,
  BarChart3,
  CheckCircle2,
} from "lucide-react"

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about the Somalia Elections Data Hub, our mission, vision, and commitment to democratic transparency.",
}

const VALUES = [
  {
    icon: Shield,
    title: "Non-Partisan",
    description:
      "We operate independently of any political party, government entity, or interest group, ensuring unbiased data and analysis.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description:
      "All our data, methodologies, and sources are openly available for public scrutiny and verification.",
  },
  {
    icon: CheckCircle2,
    title: "Accuracy",
    description:
      "We verify data from multiple sources and follow rigorous fact-checking standards before publication.",
  },
  {
    icon: Users,
    title: "Inclusivity",
    description:
      "We serve all Somali citizens regardless of clan, region, or political affiliation, with multilingual content.",
  },
]

const MODULES = [
  {
    icon: BarChart3,
    title: "Election Repository",
    description: "Comprehensive election data including results, voter statistics, candidate information, and historical records.",
    color: "bg-elections/10 text-elections",
  },
  {
    icon: Users,
    title: "Government Profiles",
    description: "Detailed profiles of elected officials with biographical information, initiatives, and contact details.",
    color: "bg-profiles/10 text-profiles",
  },
  {
    icon: Target,
    title: "Promise Tracker",
    description: "Real-time tracking of government commitments with progress updates and evidence of action.",
    color: "bg-promises/10 text-promises",
  },
  {
    icon: BookOpen,
    title: "Policy & Legal",
    description: "Access to electoral laws, constitutional provisions, regulatory frameworks, and civic education resources.",
    color: "bg-policy/10 text-policy",
  },
  {
    icon: Globe,
    title: "Reports & Media",
    description: "Official analyses, observer mission reports, statistical publications, and policy briefs.",
    color: "bg-reports/10 text-reports",
  },
]

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: "About" }]} />

      {/* Hero */}
      <div className="mb-12 max-w-3xl">
        <h1 className="text-pretty text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          About the Somalia Elections Data Hub
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          The Somalia Elections Data Hub is an independent, non-partisan platform
          providing comprehensive election data, government accountability
          tracking, and civic education resources. We believe that access to
          accurate, transparent electoral information is fundamental to a healthy
          democracy.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="mb-12 grid gap-6 lg:grid-cols-2">
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <Target className="size-5 text-primary" />
              </div>
              <CardTitle>Our Mission</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="leading-relaxed text-muted-foreground">
              To empower Somali citizens, researchers, journalists, and
              policymakers with reliable, accessible election data and
              accountability tools that strengthen democratic governance and
              public trust in institutions.
            </p>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <Eye className="size-5 text-primary" />
              </div>
              <CardTitle>Our Vision</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="leading-relaxed text-muted-foreground">
              A Somalia where every citizen has access to transparent, accurate
              electoral information, enabling informed civic participation and
              holding leaders accountable to their commitments.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Core Values */}
      <section className="mb-12">
        <h2 className="mb-6 text-xl font-semibold text-foreground">Core Values</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value) => (
            <Card key={value.title} className="text-center">
              <CardContent className="pt-6">
                <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-primary/10">
                  <value.icon className="size-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">{value.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Platform Modules */}
      <section className="mb-12">
        <h2 className="mb-6 text-xl font-semibold text-foreground">Platform Modules</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((mod) => (
            <Card key={mod.title} className="transition-shadow hover:shadow-md">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${mod.color}`}>
                    <mod.icon className="size-4" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{mod.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground">{mod.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Methodology */}
      <section className="mb-12">
        <Card>
          <CardHeader>
            <CardTitle>Methodology & Data Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Our data is collected from multiple verified sources including the
                National Electoral Commission, federal and state government
                publications, international observer missions, and accredited media
                organizations. All data points undergo a multi-step verification
                process before publication.
              </p>
              <p>
                Promise tracking is based on publicly stated commitments by
                government officials, verified through official records, media
                reports, and field assessments. Progress ratings are determined by
                our independent research team using standardized evaluation
                criteria.
              </p>
              <p>
                We welcome corrections and additional data submissions from the
                public. All submissions are reviewed by our editorial team before
                integration into the platform.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

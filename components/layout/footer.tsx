import Link from "next/link"
import { Vote, Mail, Phone, MapPin } from "lucide-react"

const FOOTER_LINKS = [
  {
    title: "Elections",
    links: [
      { label: "Results", href: "/elections/results" },
      { label: "Historical", href: "/elections/historical" },
      { label: "Voter Data", href: "/elections/voters" },
      { label: "Candidates", href: "/elections/candidates" },
      { label: "Incidents", href: "/elections/incidents" },
    ],
  },
  {
    title: "Governance",
    links: [
      { label: "Government Profiles", href: "/profiles" },
      { label: "Promise Tracker", href: "/promises" },
      { label: "Policy & Legal", href: "/policy" },
      { label: "Reports & Media", href: "/reports" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Civic Education", href: "/policy?tab=civic" },
      { label: "Election Timeline", href: "/policy?tab=timeline" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="mb-4 flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Vote className="size-5" />
              </div>
              <div>
                <div className="text-sm font-bold leading-tight">Somalia Elections Data Hub</div>
                <div className="text-xs leading-tight text-background/60">Transparency & Accountability</div>
              </div>
            </Link>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-background/70">
              An independent, non-partisan platform providing comprehensive election data, government accountability tracking, and civic education resources for Somalia.
            </p>
            <div className="flex flex-col gap-2 text-sm text-background/60">
              <div className="flex items-center gap-2">
                <Mail className="size-4" />
                <span>info@somaliaelections.org</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="size-4" />
                <span>+252 1 234 5678</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="size-4" />
                <span>Mogadishu, Somalia</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((section) => (
            <div key={section.title}>
              <h3 className="mb-3 text-sm font-semibold text-background/90">{section.title}</h3>
              <ul className="flex flex-col gap-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-background/60 transition-colors hover:text-background"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-background/10 pt-6 sm:flex-row">
          <p className="text-xs text-background/50">
            {new Date().getFullYear()} Somalia Elections Data Hub. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-background/50">
            <Link href="/about" className="hover:text-background">Privacy Policy</Link>
            <Link href="/about" className="hover:text-background">Terms of Use</Link>
            <Link href="/about" className="hover:text-background">Methodology</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

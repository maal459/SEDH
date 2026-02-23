"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  Menu,
  X,
  ChevronDown,
  Search,
  Vote,
  Users,
  ClipboardCheck,
  Scale,
  FileText,
  Phone,
  Info,
  Home,
  BarChart3,
  History,
  UserCheck,
  AlertTriangle,
  BookOpen,
  Calendar,
  Lightbulb,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { SearchDialog } from "@/components/layout/search-dialog"

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "About", href: "/about", icon: Info },
  {
    label: "Elections",
    href: "/elections",
    icon: Vote,
    children: [
      { label: "Overview", href: "/elections", icon: Vote, description: "Election repository overview" },
      { label: "Results", href: "/elections/results", icon: BarChart3, description: "2024 election results and charts" },
      { label: "Historical", href: "/elections/historical", icon: History, description: "Historical election trends" },
      { label: "Voter Data", href: "/elections/voters", icon: Users, description: "Demographics and turnout" },
      { label: "Candidates", href: "/elections/candidates", icon: UserCheck, description: "Candidate performance" },
      { label: "Incidents", href: "/elections/incidents", icon: AlertTriangle, description: "Incidents and disputes" },
    ],
  },
  { label: "Profiles", href: "/profiles", icon: Users },
  { label: "Promises", href: "/promises", icon: ClipboardCheck },
  {
    label: "Policy",
    href: "/policy",
    icon: Scale,
    children: [
      { label: "Laws & Regulations", href: "/policy?tab=laws", icon: Scale, description: "Legal frameworks" },
      { label: "Timeline", href: "/policy?tab=timeline", icon: Calendar, description: "Key electoral dates" },
      { label: "Civic Education", href: "/policy?tab=civic", icon: Lightbulb, description: "Guides and resources" },
    ],
  },
  { label: "Reports", href: "/reports", icon: FileText },
  { label: "Contact", href: "/contact", icon: Phone },
]

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href.split("?")[0])
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-sm">
        {/* Top bar */}
        <div className="bg-primary">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs text-primary-foreground">
            <span className="font-medium">Somalia Elections Data Hub</span>
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-1.5 rounded-sm bg-primary-foreground/10 px-2.5 py-1 text-primary-foreground transition-colors hover:bg-primary-foreground/20"
            >
              <Search className="size-3" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="ml-1.5 hidden rounded border border-primary-foreground/20 px-1 text-[10px] sm:inline">
                {"Ctrl+K"}
              </kbd>
            </button>
          </div>
        </div>

        {/* Main nav */}
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Vote className="size-5" />
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-bold leading-tight text-foreground">SEDH</div>
              <div className="text-[10px] leading-tight text-muted-foreground">Data Hub</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                >
                  {item.label}
                  {item.children && <ChevronDown className="size-3.5" />}
                </Link>
                {item.children && openDropdown === item.label && (
                  <div className="absolute left-0 top-full z-50 w-72 rounded-lg border border-border bg-card p-2 shadow-lg">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="flex items-start gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-accent"
                        onClick={() => setOpenDropdown(null)}
                      >
                        <child.icon className="mt-0.5 size-4 shrink-0 text-primary" />
                        <div>
                          <div className="text-sm font-medium text-foreground">{child.label}</div>
                          <div className="text-xs text-muted-foreground">{child.description}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>

        {/* Mobile nav */}
        {mobileMenuOpen && (
          <div className="border-t border-border bg-card lg:hidden">
            <nav className="mx-auto max-w-7xl px-4 py-3">
              {NAV_ITEMS.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive(item.href)
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    }`}
                    onClick={() => !item.children && setMobileMenuOpen(false)}
                  >
                    <item.icon className="size-4" />
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-6 border-l border-border pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <child.icon className="size-3.5" />
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        )}
      </header>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  )
}

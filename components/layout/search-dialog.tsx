"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
} from "@/components/ui/command"
import {
  Vote,
  Users,
  ClipboardCheck,
  Scale,
  FileText,
  BarChart3,
  History,
  UserCheck,
  AlertTriangle,
  Phone,
  Info,
} from "lucide-react"
import { OFFICIALS, REPORTS } from "@/lib/mock-data"

interface SearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const router = useRouter()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [open, onOpenChange])

  const navigate = (href: string) => {
    onOpenChange(false)
    router.push(href)
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search"
      description="Search across elections, officials, reports, and more"
    >
      <CommandInput placeholder="Search elections, officials, reports..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem onSelect={() => navigate("/elections")}>
            <Vote className="mr-2 size-4" />
            Election Repository
          </CommandItem>
          <CommandItem onSelect={() => navigate("/elections/results")}>
            <BarChart3 className="mr-2 size-4" />
            Election Results
          </CommandItem>
          <CommandItem onSelect={() => navigate("/elections/historical")}>
            <History className="mr-2 size-4" />
            Historical Elections
          </CommandItem>
          <CommandItem onSelect={() => navigate("/elections/voters")}>
            <Users className="mr-2 size-4" />
            Voter Data
          </CommandItem>
          <CommandItem onSelect={() => navigate("/elections/candidates")}>
            <UserCheck className="mr-2 size-4" />
            Candidate Performance
          </CommandItem>
          <CommandItem onSelect={() => navigate("/elections/incidents")}>
            <AlertTriangle className="mr-2 size-4" />
            Incidents & Disputes
          </CommandItem>
          <CommandItem onSelect={() => navigate("/profiles")}>
            <Users className="mr-2 size-4" />
            Government Profiles
          </CommandItem>
          <CommandItem onSelect={() => navigate("/promises")}>
            <ClipboardCheck className="mr-2 size-4" />
            Promise Tracker
          </CommandItem>
          <CommandItem onSelect={() => navigate("/policy")}>
            <Scale className="mr-2 size-4" />
            Policy & Legal Frameworks
          </CommandItem>
          <CommandItem onSelect={() => navigate("/reports")}>
            <FileText className="mr-2 size-4" />
            Reports & Media
          </CommandItem>
          <CommandItem onSelect={() => navigate("/about")}>
            <Info className="mr-2 size-4" />
            About
          </CommandItem>
          <CommandItem onSelect={() => navigate("/contact")}>
            <Phone className="mr-2 size-4" />
            Contact
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Officials">
          {OFFICIALS.map((official) => (
            <CommandItem
              key={official.id}
              onSelect={() => navigate(`/profiles/${official.id}`)}
            >
              <Users className="mr-2 size-4" />
              {official.name} - {official.position}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Reports">
          {REPORTS.map((report) => (
            <CommandItem
              key={report.id}
              onSelect={() => navigate("/reports")}
            >
              <FileText className="mr-2 size-4" />
              {report.title}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}

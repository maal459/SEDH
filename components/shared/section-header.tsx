import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  title: string
  description?: string
  badge?: string
  badgeColor?: string
  className?: string
  children?: React.ReactNode
}

export function SectionHeader({
  title,
  description,
  badge,
  badgeColor = "bg-primary/10 text-primary",
  className,
  children,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      {badge && (
        <span className={cn("mb-3 inline-block rounded-full px-3 py-1 text-xs font-semibold", badgeColor)}>
          {badge}
        </span>
      )}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {title}
          </h1>
          {description && (
            <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
              {description}
            </p>
          )}
        </div>
        {children && <div className="flex items-center gap-2">{children}</div>}
      </div>
    </div>
  )
}

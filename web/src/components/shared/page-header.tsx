import { ReactNode } from "react"

import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

interface PageHeaderProps {
  title: string
  description?: string
  badge?: string
  icon?: ReactNode
  actions?: ReactNode
  extra?: ReactNode
}

export function PageHeader({ title, description, badge, icon, actions, extra }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden rounded-3xl border border-border/40 bg-background/80 p-6 shadow-[0_25px_80px_-55px_rgba(244,63,94,0.8)] backdrop-blur sm:p-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(249,115,129,0.18),_transparent_55%)] opacity-80" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            {icon && <span className="text-lg">{icon}</span>}
            {badge && (
              <Badge className="border border-primary/40 bg-primary/15 uppercase tracking-[0.3em] text-[0.65rem] text-primary">
                {badge}
              </Badge>
            )}
          </div>
          <div className="space-y-3">
            <h1 className="text-pretty text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              {title}
            </h1>
            {description && <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">{description}</p>}
          </div>
        </div>
        {actions && <div className="flex flex-col items-start gap-4 lg:items-end">{actions}</div>}
      </div>
      {extra && (
        <div className="relative mt-6 pt-6">
          <Separator className="mb-6 bg-border/40" />
          {extra}
        </div>
      )}
    </header>
  )
}

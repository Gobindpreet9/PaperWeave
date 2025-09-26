"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

import { useMemo, useState } from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { authLinks, footerSections, navSections, mainNavLinks, secondaryNavSections } from "@/config/navigation"

interface AppShellProps {
  children: React.ReactNode
}


export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const hideChrome = useMemo(() => {
    if (!pathname) return false
    return ["/auth", "/404", "/500"].some((section) => pathname.startsWith(section))
  }, [pathname])

  if (hideChrome) {
    return <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,119,146,0.12),_transparent_45%),_linear-gradient(160deg,_rgba(12,2,18,0.95),_rgba(12,2,18,0.98)_40%,_rgba(28,7,20,0.95))] text-foreground">{children}</div>
  }

  return (
    <div className="relative min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,119,146,0.12),_transparent_45%),_linear-gradient(160deg,_rgba(12,2,18,0.95),_rgba(12,2,18,0.98)_40%,_rgba(28,7,20,0.95))] text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(249,115,129,0.18),_transparent_35%),_radial-gradient(circle_at_80%_10%,_rgba(226,109,167,0.14),_transparent_45%)] blur-3xl" />

      <nav className="relative z-20 border-b border-border/30 bg-background/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 text-2xl font-semibold">
            <span className="text-3xl">🎙️</span>
            PodPoiesis
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {/* Core workflow links */}
            {mainNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-background/70",
                )}
              >
                {link.title}
                {link.badge && (
                  <span className="ml-2 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] uppercase tracking-wide text-primary">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}

            {/* More dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  More
                  <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 animate-none">
                {secondaryNavSections.map((section, sectionIndex) => (
                  <div key={section.label}>
                    {sectionIndex > 0 && <DropdownMenuSeparator />}
                    <DropdownMenuLabel className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                      {section.label}
                    </DropdownMenuLabel>
                    {section.links.map((link) => (
                      <DropdownMenuItem key={link.href} asChild>
                        <Link href={link.href} className="flex flex-col items-start">
                          <span className="font-medium">{link.title}</span>
                          <span className="text-xs text-muted-foreground">{link.description}</span>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </div>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            {authLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                {link.title}
              </Link>
            ))}
            <Button asChild size="sm" variant="outline" className="font-medium">
              <Link href="/pricing">View plans</Link>
            </Button>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" aria-label="Open navigation" className="shrink-0">
                  Menu
                </Button>
              </SheetTrigger>
              <SheetContent className="w-[320px] bg-background/95 backdrop-blur">
                <SheetHeader className="text-left">
                  <SheetTitle className="flex items-center gap-2 text-lg">
                    <span className="text-xl">🎙️</span>
                    PodPoiesis
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-6 flex flex-col gap-4">
                  <div className="space-y-4">
                    {navSections.map((section) => (
                      <div key={section.label} className="space-y-2">
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                          {section.label}
                        </h3>
                        <div className="space-y-1">
                          {section.links.map((link) => (
                            <Link
                              key={link.href}
                              href={link.href}
                              onClick={() => setOpen(false)}
                              className="block rounded-md px-3 py-2 text-sm text-foreground transition hover:bg-background/70"
                            >
                              {link.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <Separator className="bg-border/40" />
                  <div className="space-y-2">
                    {authLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="block text-sm text-muted-foreground transition hover:text-primary"
                      >
                        {link.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>


      <div className="relative z-10">{children}</div>

      <footer className="relative z-10 mt-16 border-t border-border/30 bg-background/80 backdrop-blur">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
            {/* App Info Section */}
            <div className="space-y-4 lg:max-w-sm">
              <Link href="/" className="flex items-center gap-3 text-xl font-semibold">
                <span className="text-2xl">🎙️</span>
                PodPoiesis
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Transform prose into cinematic audio experiences with persona-aware voices, intelligent chapters, and private distribution.
              </p>
            </div>

            {/* Divider Line */}
            <div className="hidden lg:block w-px bg-border/40" />

            {/* Navigation Sections */}
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 flex-1">
              {footerSections.map((section) => (
                <div key={section.title} className="space-y-3">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                    {section.title}
                  </h3>
                  <ul className="space-y-2.5 text-sm text-muted-foreground">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="transition-colors hover:text-primary">
                          {link.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-border/20 bg-background/70">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p>© {new Date().getFullYear()} PodPoiesis. Crafted for storytellers.</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/privacy" className="hover:text-primary">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-primary">
                Terms
              </Link>
              <Link href="/contact" className="hover:text-primary">
                Contact
              </Link>
              <Link href="/help" className="hover:text-primary">
                Help Center
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}


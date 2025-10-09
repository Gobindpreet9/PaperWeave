import Link from "next/link"

import { cn, gradients } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function StyleGuidePage() {
  if (process.env.NODE_ENV === 'production') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold">Page Not Found</h1>
          <p className="text-muted-foreground">This page is only available in development.</p>
          <Link href="/" className="mt-4 inline-block text-primary hover:underline">
            Go back home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(255,119,146,0.12),_transparent_45%),_linear-gradient(160deg,_rgba(12,2,18,0.95),_rgba(12,2,18,0.98)_40%,_rgba(28,7,20,0.95))]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(249,115,129,0.18),_transparent_35%),_radial-gradient(circle_at_80%_10%,_rgba(226,109,167,0.14),_transparent_45%)] blur-3xl" />
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pb-24 pt-20 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-3">
            <Badge className="w-fit bg-secondary/60 text-xs uppercase tracking-[0.3em] text-secondary-foreground"> 
              Development Only
            </Badge>
            <h1 className="text-4xl font-semibold">PodPoiesis Style Guide</h1>
            <p className="text-muted-foreground">
              Design tokens, components, and patterns for consistent UI development.
            </p>
          </div>
          <Link href="/">
            <Button variant="outline">← Back to Home</Button>
          </Link>
        </div>

        <section className="space-y-10">
          <div className="flex flex-col gap-3">
            <Badge className="w-fit bg-secondary/60 text-xs uppercase tracking-[0.3em] text-secondary-foreground">
              Design tokens
            </Badge>
            <div className="flex flex-col gap-2">
              <h2 className="text-3xl font-semibold">Color System</h2>
              <p className="text-sm text-muted-foreground">
                Modern, cinematic dark surfaces with glowing maroon accents and elegant motion. Reuse these tokens across every surface for coherence and accessibility.
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
            <Card className="relative overflow-hidden border-none bg-gradient-to-br from-[#17040f]/80 via-[#0a0107]/95 to-[#050104]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(233,123,123,0.14),_transparent_40%),_radial-gradient(circle_at_80%_50%,_rgba(190,73,110,0.12),_transparent_55%)]" />
              <CardHeader className="relative z-10 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge className="bg-primary/15 text-xs uppercase tracking-[0.3em] text-primary">
                    Palette
                  </Badge>
                  <span className="text-sm text-muted-foreground">Super Dark Maroon Core</span>
                </div>
                <CardTitle className="text-2xl font-semibold">
                  Hues & Surfaces
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10 grid gap-4 sm:grid-cols-2">
                {[
                  { label: "Primary", value: "HSL 349 83% 48%", swatch: "bg-primary" },
                  { label: "Background", value: "HSL 12 59% 7%", swatch: "bg-background" },
                  { label: "Accent", value: "HSL 10 68% 50%", swatch: "bg-accent" },
                  { label: "Muted", value: "HSL 350 26% 14%", swatch: "bg-muted" },
                  { label: "Border", value: "HSL 356 25% 18%", swatch: "bg-border" },
                  { label: "Glow", value: "Linear gradient", swatch: gradients.brand },
                ].map((token) => (
                  <div
                    key={token.label}
                    className="group flex flex-col gap-3 rounded-2xl border border-border/40 bg-background/30 p-4 transition-all hover:-translate-y-1 hover:border-primary/60"
                  >
                    <div className={cn("h-16 rounded-xl", token.swatch)} />
                    <div>
                      <p className="text-sm font-medium text-foreground/90">
                        {token.label}
                      </p>
                      <p className="text-xs text-muted-foreground">{token.value}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card className="border border-border/50 bg-background/40">
              <CardHeader className="space-y-2">
                <Badge className="w-fit bg-secondary/40 text-xs uppercase tracking-[0.3em] text-secondary-foreground">
                  Typography
                </Badge>
                <CardTitle className="text-2xl font-semibold">Geist Sans & Geist Mono</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-sm text-muted-foreground">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    Display
                  </p>
                  <p className="text-4xl font-semibold text-foreground">PodPoiesis</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    Body
                  </p>
                  <p>
                    Tailored for clarity on dark backgrounds. Maintain consistent line-spacing (1.55) for readability across long-form content.
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    Mono
                  </p>
                  <p className="font-mono text-sm text-foreground/90">
                    const voice = &quot;podpoiesis&quot;;
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex flex-col gap-2">
            <Badge className="w-fit bg-secondary/60 text-xs uppercase tracking-[0.3em] text-secondary-foreground">
              Components
            </Badge>
            <h2 className="text-3xl font-semibold">UI Components</h2>
            <p className="text-sm text-muted-foreground">
              Customized shadcn/ui components with PodPoiesis design tokens.
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <Card className="border-border/50 bg-background/40">
              <CardHeader>
                <CardTitle>Buttons</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  <Button>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button size="sm">Small</Button>
                  <Button>Default</Button>
                  <Button size="lg">Large</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-background/40">
              <CardHeader>
                <CardTitle>Badges</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  <Badge>Default</Badge>
                  <Badge className="bg-secondary/60">Secondary</Badge>
                  <Badge className="bg-primary/10 text-primary border border-primary/40">Outline</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-background/40">
              <CardHeader>
                <CardTitle>Cards</CardTitle>
              </CardHeader>
              <CardContent>
                <Card className="border-none bg-card/40">
                  <CardHeader>
                    <CardTitle className="text-base">Nested Card</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    Cards have rounded corners, backdrop blur, and subtle shadows.
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex flex-col gap-2">
            <Badge className="w-fit bg-secondary/60 text-xs uppercase tracking-[0.3em] text-secondary-foreground">
              Guidelines
            </Badge>
            <h2 className="text-3xl font-semibold">Design Principles</h2>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-border/50 bg-background/40">
              <CardHeader>
                <CardTitle>Animation Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>• Duration: 300ms for micro-interactions</p>
                <p>• Easing: ease-out for natural feel</p>
                <p>• Transforms: Subtle translate and scale effects</p>
                <p>• Focus: Ring animations with 2px thickness</p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-background/40">
              <CardHeader>
                <CardTitle>Accessibility</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>• Contrast: WCAG AA compliant</p>
                <p>• Focus: Clear ring indicators</p>
                <p>• Navigation: Full keyboard support</p>
                <p>• Screen readers: Proper ARIA labels</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  )
}

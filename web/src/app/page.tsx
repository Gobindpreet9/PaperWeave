import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"

const heroHighlights = [
  {
    title: "Persona-perfect voices",
    description:
      "Blend AI narration with curated personas that feel human, intimate, and on-brand.",
  },
  {
    title: "Chapter aware",
    description:
      "Auto-detect structures or craft your own. Skip ahead, rewind, or batch-generate chapters in one sweep.",
  },
  {
    title: "Set-and-forget distribution",
    description:
      "Private RSS feeds, playlists, and downloads updated the moment new audio drops.",
  },
]

const formats = [
  {
    slug: "full",
    label: "Full Text",
    headline: "Narrate everything",
    body: "Read-throughs that stay faithful to the original document with premium voice styling.",
  },
  {
    slug: "summary",
    label: "Summary",
    headline: "Hit the highlights",
    body: "Concise, AI-authored recaps paired with tone-aware narration and smart show notes.",
  },
  {
    slug: "podcast",
    label: "Podcast",
    headline: "Co-hosted conversations",
    body: "Single or dual AI hosts riff through your content like a professionally produced show.",
  },
]

const ctaLinks = [
  {
    href: "/upload",
    label: "Start uploading",
    tooltip: "Upload files or paste URLs to get started",
  },
  {
    href: "/library",
    label: "Browse library",
    tooltip: "Organize episodes, playlists, and AI show notes",
  },
]

const features = [
  {
    title: "Multi-format ingestion",
    description: "Upload PDFs, DOCX, EPUB, TXT files or paste article URLs. Smart extraction preserves structure and formatting.",
    icon: "📄",
  },
  {
    title: "AI-powered voices",
    description: "Choose from premium voice libraries with persona prompts. Create single or multi-speaker podcast experiences.",
    icon: "🎤",
  },
  {
    title: "Intelligent chaptering",
    description: "Auto-detect table of contents or let AI propose chapter structures. Generate selectively to save credits.",
    icon: "📚",
  },
  {
    title: "Private distribution",
    description: "Get your personal RSS feed that works with any podcast app. Automatic updates, secure access tokens.",
    icon: "🔒",
  },
]

export default function Home() {
  return (
    <TooltipProvider>
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pb-28 pt-12 sm:px-8 lg:px-12">
        <div className="pointer-events-none absolute -left-40 top-0 hidden h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,_rgba(249,115,129,0.12),_transparent_60%)] blur-3xl lg:block" />
        <div className="pointer-events-none absolute -right-32 top-48 hidden h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,_rgba(226,109,167,0.12),_transparent_70%)] blur-3xl lg:block" />

        <main className="relative z-10 flex flex-col gap-20">
          {/* Hero Section */}
          <section className="space-y-12">
            <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex flex-col gap-8">
                <Badge className="w-fit border border-primary/40 bg-primary/10 text-xs font-medium uppercase tracking-[0.3em] text-primary">
                  Transform text to audio
                </Badge>
                <div className="space-y-6">
                  <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                    Convert any document into a cinematic audio experience in minutes.
                  </h1>
                  <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
                    Upload docs, paste links, or draft scripts. PodPoiesis stitches persona-perfect voices, AI chaptering, and private RSS feeds so your audience listens the way you imagined.
                  </p>
                </div>
              <div className="flex flex-wrap items-center gap-4">
                <Button asChild size="lg" className="group">
                  <Link href="/generate">
                    Start generating
                    <span className="translate-x-0 transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </Button>
                <div className="flex flex-wrap items-center gap-3">
                  {ctaLinks.map((link) => (
                    <Tooltip key={link.href}>
                      <TooltipTrigger asChild>
                        <Link
                          href={link.href}
                          className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                        >
                          {link.label}
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent className="text-xs text-muted-foreground">
                        {link.tooltip}
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
              </div>
              </div>

              {/* Preview Panel */}
              <div className="relative flex items-start justify-center">
                <div className="relative w-full max-w-md rounded-[36px] border border-primary/30 bg-gradient-to-bl from-rose-900/80 via-[#12040f]/90 to-[#070307]/95 p-6 shadow-[0_40px_120px_-45px_rgba(244,63,94,0.55)] backdrop-blur-2xl before:absolute before:inset-0 before:-z-10 before:rounded-[40px] before:bg-[radial-gradient(circle_at_top,_rgba(248,113,133,0.35),_transparent_60%)] before:opacity-70">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-2xl">🎧</span>
                    <Badge className="bg-secondary/60 text-xs uppercase tracking-[0.35em] text-secondary-foreground">
                      Live Preview
                    </Badge>
                  </div>
                  <Tabs defaultValue="podcast" className="space-y-6">
                    <TabsList className="grid grid-cols-3 gap-2 rounded-full bg-background/10 p-1">
                      {formats.map((format) => (
                        <TabsTrigger
                          key={format.slug}
                          value={format.slug}
                          className="rounded-full text-xs font-semibold transition-all data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                        >
                          {format.label}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                    {formats.map((format) => (
                      <TabsContent key={format.slug} value={format.slug} className="space-y-4">
                      <Card className="border-none bg-background/20 shadow-[0_30px_80px_-40px_rgba(255,255,255,0.25)]">
                          <CardHeader className="px-6">
                            <CardTitle className="text-lg font-semibold">
                              {format.headline}
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4 px-6 pb-6 text-sm text-muted-foreground">
                            <p>{format.body}</p>
                            <div className="rounded-2xl border border-border/30 bg-background/30 p-4">
                              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                                Sample Hosts
                              </p>
                              <p className="mt-2 text-sm text-foreground">
                                Lex & Aria
                              </p>
                              <p className="text-xs text-muted-foreground">
                                &quot;Let&apos;s unpack the market outlook and what it means for your team.&quot;
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>
                    ))}
                  </Tabs>
                </div>
              </div>
            </div>
            
            {/* Hero Highlights - Full Width */}
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {heroHighlights.map((item) => (
                <Card
                  key={item.title}
                  className="border-border/50 bg-background/40 transition-all hover:-translate-y-1 hover:border-primary/60"
                >
                  <CardHeader className="space-y-3">
                    <CardTitle className="text-lg font-semibold">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    {item.description}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Features Section */}
          <section className="space-y-12">
            <div className="text-center space-y-4">
              <Badge className="bg-secondary/60 text-xs uppercase tracking-[0.3em] text-secondary-foreground">
                Features
              </Badge>
              <h2 className="text-3xl font-semibold">Everything you need to create premium audio</h2>
              <p className="mx-auto max-w-2xl text-muted-foreground">
                From document ingestion to private distribution, PodPoiesis handles the entire workflow so you can focus on your content.
              </p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {features.map((feature) => (
                <Card
                  key={feature.title}
                  className="border-border/50 bg-background/40 transition-all hover:-translate-y-1 hover:border-primary/60"
                >
                  <CardHeader className="space-y-3">
                    <div className="text-3xl">{feature.icon}</div>
                    <CardTitle className="text-lg font-semibold">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    {feature.description}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold">Ready to bring your words to life?</h2>
              <p className="mx-auto max-w-xl text-muted-foreground">
                Join thousands of creators, professionals, and learners who are already transforming their content with PodPoiesis.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" className="group">
                Get started for free
                <span className="translate-x-0 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Button>
              <Button variant="outline" size="lg">
                View pricing
              </Button>
        </div>
          </section>
        </main>
      </div>
    </TooltipProvider>
  )
}
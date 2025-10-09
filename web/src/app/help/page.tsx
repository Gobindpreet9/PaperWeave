"use client"

import Link from "next/link"
import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHeader } from "@/components/shared/page-header"

const faqCategories = [
  {
    id: "getting-started",
    name: "Getting Started",
    icon: "🚀",
    faqs: [
      {
        question: "How do I create my first audio file?",
        answer: "Start by uploading a document or pasting a URL on the Upload page. Choose your voice and format on the Generate page, then click 'Generate Audio'. Your file will be ready in minutes!"
      },
      {
        question: "What file formats can I upload?",
        answer: "We support PDF, DOCX, EPUB, and TXT files, plus web URLs. Files should be under 10MB for best performance."
      },
      {
        question: "How long does audio generation take?",
        answer: "Most audio files are ready in 2-5 minutes, depending on length and quality settings. Pro users get priority processing for faster generation."
      }
    ]
  },
  {
    id: "audio-generation",
    name: "Audio Generation",
    icon: "🎤",
    faqs: [
      {
        question: "How do I choose the best voice for my content?",
        answer: "Consider your audience and content type. Use Professional voices for business content, Conversational for storytelling, and Educational for learning materials. Listen to voice samples before deciding."
      },
      {
        question: "Can I customize the AI voice personality?",
        answer: "Yes! Use persona prompts to define tone, pacing, and style. For example: 'Speak in a warm, encouraging tone suitable for beginners' or 'Use a professional, authoritative voice for business presentations'."
      },
      {
        question: "What's the difference between Full, Summary, and Podcast formats?",
        answer: "Full narration reads your entire document. Summary creates condensed highlights. Podcast format adds conversational elements with AI co-hosts discussing your content."
      }
    ]
  },
  {
    id: "library-management",
    name: "Library & Playlists",
    icon: "📚",
    faqs: [
      {
        question: "How do I organize my audio files?",
        answer: "Use playlists to group related content, add tags during generation, and use the search function to find specific files. You can also sort by date, duration, or popularity."
      },
      {
        question: "Can I share my audio files?",
        answer: "Yes! Generate a private RSS feed to share with specific people, or download files directly. RSS feeds work with any podcast app and update automatically."
      },
      {
        question: "How long are my files stored?",
        answer: "Files are stored based on your plan: Starter (30 days), Creator (1 year), Professional+ (forever). You can always download files for local storage."
      }
    ]
  },
  {
    id: "billing-plans",
    name: "Billing & Plans",
    icon: "💳",
    faqs: [
      {
        question: "How do credits work?",
        answer: "Credits are consumed based on audio length and quality. A 10-minute standard audio uses ~10 credits. Premium quality uses ~15 credits. Unused credits roll over for up to 12 months."
      },
      {
        question: "Can I change my plan anytime?",
        answer: "Yes! Upgrade immediately or downgrade at your next billing cycle. When upgrading, you're charged the prorated difference right away."
      },
      {
        question: "What happens if I exceed my limits?",
        answer: "You can purchase additional credits or upgrade your plan. We'll notify you when approaching limits and provide options to continue without interruption."
      }
    ]
  },
  {
    id: "technical",
    name: "Technical Support",
    icon: "⚙️",
    faqs: [
      {
        question: "Why is my audio generation failing?",
        answer: "Common issues: file too large (>10MB), unsupported format, or temporary server load. Try reducing file size, converting to supported format, or waiting a few minutes."
      },
      {
        question: "Can I use PodPoiesis with my existing tools?",
        answer: "Yes! Professional plans include API access for integration. We also support RSS feeds that work with any podcast app, and direct file downloads."
      },
      {
        question: "Is my data secure and private?",
        answer: "Absolutely. We use enterprise-grade encryption, never share your content, and you can delete your data anytime. See our Privacy Policy for full details."
      }
    ]
  }
]

const guides = [
  {
    title: "Complete Beginner's Guide",
    description: "Everything you need to know to get started with PodPoiesis",
    duration: "10 min read",
    category: "Getting Started",
    href: "#"
  },
  {
    title: "Voice Selection Best Practices",
    description: "How to choose the perfect voice for different content types",
    duration: "5 min read", 
    category: "Audio Generation",
    href: "#"
  },
  {
    title: "Setting Up Your RSS Feed",
    description: "Create and customize your private podcast feed",
    duration: "7 min read",
    category: "Distribution",
    href: "#"
  },
  {
    title: "API Integration Guide",
    description: "Automate your workflow with our REST API",
    duration: "15 min read",
    category: "Advanced",
    href: "#"
  }
]

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("getting-started")

  const filteredFaqs = faqCategories.find(cat => cat.id === selectedCategory)?.faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  ) || []

  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button variant="outline" asChild>
        <Link href="/contact">Contact Support</Link>
      </Button>
      <Button asChild className="group">
        <Link href="mailto:support@podpoiesis.com">
          Email Us
          <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </Button>
    </div>
  )

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-8">
      <PageHeader
        title="Help Center"
        description="Find answers to common questions, browse guides, and get the support you need."
        badge="Support"
        icon="❓"
        actions={actions}
      />

      <div className="mt-12 space-y-12">
        {/* Search */}
        <Card>
          <CardContent className="p-6">
            <div className="mx-auto max-w-md">
              <Input
                placeholder="Search for help topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-center"
              />
            </div>
          </CardContent>
        </Card>

        {/* Quick Start Guides */}
        <section className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-semibold">Popular Guides</h2>
            <p className="mt-2 text-muted-foreground">
              Step-by-step tutorials to help you get the most out of PodPoiesis
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {guides.map((guide) => (
              <Card key={guide.title} className="transition-all hover:shadow-lg">
                <CardHeader>
                  <Badge variant="secondary" className="w-fit text-xs">
                    {guide.category}
                  </Badge>
                  <CardTitle className="text-lg leading-tight">
                    {guide.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {guide.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {guide.duration}
                    </span>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={guide.href}>Read →</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-semibold">Frequently Asked Questions</h2>
            <p className="mt-2 text-muted-foreground">
              Find quick answers to common questions
            </p>
          </div>

          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="grid w-full grid-cols-5">
              {faqCategories.map((category) => (
                <TabsTrigger key={category.id} value={category.id} className="text-xs">
                  <span className="mr-1">{category.icon}</span>
                  <span className="hidden sm:inline">{category.name}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {faqCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-6">
                <div className="space-y-4">
                  {(searchQuery ? filteredFaqs : category.faqs).map((faq, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle className="text-lg">{faq.question}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{faq.answer}</p>
                      </CardContent>
                    </Card>
                  ))}
                  {searchQuery && filteredFaqs.length === 0 && (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">
                        No results found for "{searchQuery}". Try different keywords or{" "}
                        <Link href="/contact" className="text-primary hover:underline">
                          contact support
                        </Link>
                        .
                      </p>
                    </div>
                  )}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </section>

        {/* Contact Options */}
        <section className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-semibold">Still Need Help?</h2>
            <p className="mt-2 text-muted-foreground">
              Our support team is here to help you succeed
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="text-center">
              <CardHeader>
                <div className="text-3xl mb-2">💬</div>
                <CardTitle>Live Chat</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Chat with our support team in real-time
                </p>
                <p className="text-xs text-muted-foreground mb-4">
                  Available Mon-Fri, 9AM-5PM EST
                </p>
                <Button className="w-full">Start Chat</Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="text-3xl mb-2">📧</div>
                <CardTitle>Email Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Send us a detailed message about your issue
                </p>
                <p className="text-xs text-muted-foreground mb-4">
                  Response within 24 hours
                </p>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/contact">Send Email</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="text-3xl mb-2">📚</div>
                <CardTitle>Video Tutorials</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Watch step-by-step video guides
                </p>
                <p className="text-xs text-muted-foreground mb-4">
                  New tutorials added weekly
                </p>
                <Button variant="outline" className="w-full">
                  Watch Videos
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Status & Updates */}
        <section className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-green-500">●</span>
                System Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Audio Generation</span>
                  <Badge variant="default" className="bg-green-500">
                    Operational
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">File Uploads</span>
                  <Badge variant="default" className="bg-green-500">
                    Operational
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">RSS Feeds</span>
                  <Badge variant="default" className="bg-green-500">
                    Operational
                  </Badge>
                </div>
              </div>
              <div className="mt-4 text-center">
                <Link href="/500" className="text-sm text-muted-foreground hover:text-primary">
                  View detailed status →
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}

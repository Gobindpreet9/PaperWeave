import Link from "next/link"
import React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { PageHeader } from "@/components/shared/page-header"

const pricingTiers = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "Perfect for trying out PodPoiesis",
    features: [
      "5 audio generations per month",
      "Up to 10 minutes per audio",
      "Basic voice library (4 voices)",
      "MP3 downloads",
      "Community support",
    ],
    limitations: [
      "No RSS feeds",
      "No custom personas",
      "Standard quality only",
    ],
    buttonText: "Get Started Free",
    buttonVariant: "outline" as const,
    popular: false,
  },
  {
    name: "Creator",
    price: "$19",
    period: "month",
    description: "For content creators and professionals",
    features: [
      "100 audio generations per month",
      "Up to 2 hours per audio",
      "Premium voice library (12+ voices)",
      "All audio formats (MP3, WAV, M4A)",
      "Private RSS feeds",
      "Custom persona prompts",
      "Chapter detection",
      "Priority processing",
      "Email support",
    ],
    limitations: [],
    buttonText: "Start Creating",
    buttonVariant: "default" as const,
    popular: true,
  },
  {
    name: "Professional",
    price: "$49",
    period: "month",
    description: "For teams and heavy users",
    features: [
      "500 audio generations per month",
      "Unlimited audio length",
      "Full voice library (25+ voices)",
      "All formats + lossless",
      "Multiple RSS feeds",
      "Advanced automation",
      "Batch processing",
      "API access",
      "White-label options",
      "Priority support",
      "Team collaboration",
    ],
    limitations: [],
    buttonText: "Go Professional",
    buttonVariant: "outline" as const,
    popular: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "contact us",
    description: "For large organizations",
    features: [
      "Unlimited generations",
      "Custom voice training",
      "Dedicated infrastructure",
      "SSO & advanced security",
      "Custom integrations",
      "Dedicated account manager",
      "SLA guarantees",
      "On-premise deployment options",
    ],
    limitations: [],
    buttonText: "Contact Sales",
    buttonVariant: "outline" as const,
    popular: false,
  },
]

const faqs = [
  {
    question: "How do credits work?",
    answer: "Each audio generation consumes credits based on length and quality. A 10-minute standard quality audio uses ~10 credits, while premium quality uses ~15 credits. Unused credits roll over for up to 12 months.",
  },
  {
    question: "Can I change my plan anytime?",
    answer: "Yes! You can upgrade or downgrade your plan at any time. When upgrading, you'll be charged the prorated difference immediately. When downgrading, the change takes effect at your next billing cycle.",
  },
  {
    question: "What's included in the voice library?",
    answer: "Our voice library includes professional narrators, conversational speakers, and specialized voices for different content types. Premium plans include access to celebrity voice clones and custom voice training.",
  },
  {
    question: "How does the RSS feed work?",
    answer: "We generate a private RSS feed URL that works with any podcast app. Your feed updates automatically when you create new audio, and you can customize metadata, artwork, and distribution settings.",
  },
  {
    question: "Is there an API available?",
    answer: "Yes! Professional and Enterprise plans include full API access for automated workflows. You can programmatically upload content, trigger generations, and retrieve audio files.",
  },
  {
    question: "What file formats do you support?",
    answer: "We accept PDF, DOCX, EPUB, TXT files, and web URLs. Output formats include MP3, WAV, M4A, and lossless FLAC for Professional+ plans.",
  },
]

const comparisonFeatures = [
  {
    category: "Generation Limits",
    features: [
      { name: "Monthly generations", starter: "5", creator: "100", professional: "500", enterprise: "Unlimited" },
      { name: "Max audio length", starter: "10 min", creator: "2 hours", professional: "Unlimited", enterprise: "Unlimited" },
      { name: "Concurrent generations", starter: "1", creator: "3", professional: "10", enterprise: "Unlimited" },
    ],
  },
  {
    category: "Voice & Quality",
    features: [
      { name: "Voice library size", starter: "4 voices", creator: "12+ voices", professional: "25+ voices", enterprise: "Custom" },
      { name: "Custom personas", starter: "❌", creator: "✅", professional: "✅", enterprise: "✅" },
      { name: "Voice cloning", starter: "❌", creator: "❌", professional: "✅", enterprise: "✅" },
      { name: "Audio quality", starter: "Standard", creator: "Premium", professional: "Premium+", enterprise: "Custom" },
    ],
  },
  {
    category: "Distribution",
    features: [
      { name: "RSS feeds", starter: "❌", creator: "1 feed", professional: "5 feeds", enterprise: "Unlimited" },
      { name: "Custom domains", starter: "❌", creator: "❌", professional: "✅", enterprise: "✅" },
      { name: "White-label", starter: "❌", creator: "❌", professional: "✅", enterprise: "✅" },
    ],
  },
  {
    category: "Support & Features",
    features: [
      { name: "Support level", starter: "Community", creator: "Email", professional: "Priority", enterprise: "Dedicated" },
      { name: "API access", starter: "❌", creator: "❌", professional: "✅", enterprise: "✅" },
      { name: "Team collaboration", starter: "❌", creator: "❌", professional: "✅", enterprise: "✅" },
    ],
  },
]

export default function PricingPage() {
  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button variant="outline" asChild>
        <Link href="/contact">Contact Sales</Link>
      </Button>
      <Button asChild className="group">
        <Link href="/auth/signup">
          Start Free Trial
          <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </Button>
    </div>
  )

  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-12 sm:px-8">
      <PageHeader
        title="Choose Your Plan"
        description="Transform your content into premium audio experiences. Start free, upgrade as you grow."
        badge="Pricing"
        icon="💳"
        actions={actions}
      />

      <div className="mt-16 space-y-20">
        {/* Pricing Tiers */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold">Simple, transparent pricing</h2>
            <p className="mt-2 text-muted-foreground">
              Choose the perfect plan for your content creation needs
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-4">
            {pricingTiers.map((tier) => (
              <Card
                key={tier.name}
                className={`relative transition-all hover:shadow-lg ${
                  tier.popular
                    ? "border-primary shadow-[0_20px_70px_-20px_rgba(244,63,94,0.3)] scale-105"
                    : "border-border/50"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center">
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{tier.price}</span>
                    {tier.price !== "Custom" && (
                      <span className="text-muted-foreground">/{tier.period}</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{tier.description}</p>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    {tier.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <span className="text-primary">✓</span>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                    {tier.limitations.map((limitation) => (
                      <div key={limitation} className="flex items-start gap-3 opacity-60">
                        <span className="text-muted-foreground">✗</span>
                        <span className="text-sm text-muted-foreground">{limitation}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    variant={tier.buttonVariant}
                    className="w-full"
                    asChild
                  >
                    <Link href={tier.name === "Enterprise" ? "/contact" : "/auth/signup"}>
                      {tier.buttonText}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Feature Comparison */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold">Feature Comparison</h2>
            <p className="mt-2 text-muted-foreground">
              Compare all features across our plans
            </p>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[800px] space-y-8">
              {comparisonFeatures.map((category) => (
                <div key={category.category}>
                  <h3 className="mb-4 text-lg font-semibold">{category.category}</h3>
                  <Card>
                    <CardContent className="p-0">
                      <div className="grid grid-cols-5 gap-px bg-border">
                        {/* Header */}
                        <div className="bg-background p-4 font-medium">Feature</div>
                        <div className="bg-background p-4 text-center font-medium">Starter</div>
                        <div className="bg-primary/5 p-4 text-center font-medium">Creator</div>
                        <div className="bg-background p-4 text-center font-medium">Professional</div>
                        <div className="bg-background p-4 text-center font-medium">Enterprise</div>
                        
                        {/* Features */}
                        {category.features.map((feature) => (
                          <React.Fragment key={feature.name}>
                            <div className="bg-background p-4 text-sm">
                              {feature.name}
                            </div>
                            <div className="bg-background p-4 text-center text-sm">
                              {feature.starter}
                            </div>
                            <div className="bg-primary/5 p-4 text-center text-sm font-medium">
                              {feature.creator}
                            </div>
                            <div className="bg-background p-4 text-center text-sm">
                              {feature.professional}
                            </div>
                            <div className="bg-background p-4 text-center text-sm">
                              {feature.enterprise}
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold">Frequently Asked Questions</h2>
            <p className="mt-2 text-muted-foreground">
              Everything you need to know about our pricing and features
            </p>
          </div>

          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <div className="mx-auto max-w-2xl space-y-6">
            <h2 className="text-3xl font-semibold">Ready to get started?</h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of creators who are already transforming their content with PodPoiesis.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" asChild className="group">
                <Link href="/auth/signup">
                  Start Free Trial
                  <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">Contact Sales</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

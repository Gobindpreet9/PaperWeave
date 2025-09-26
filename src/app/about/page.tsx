import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/shared/page-header"

const team = [
  {
    name: "Sarah Chen",
    role: "CEO & Co-founder",
    bio: "Former VP of Product at Spotify. Passionate about making content accessible through audio innovation.",
    image: "👩‍💼",
  },
  {
    name: "Marcus Rodriguez",
    role: "CTO & Co-founder", 
    bio: "AI researcher with 10+ years in voice synthesis. Previously led ML teams at Google and OpenAI.",
    image: "👨‍💻",
  },
  {
    name: "Elena Kowalski",
    role: "Head of Design",
    bio: "Award-winning UX designer focused on creator tools. Former design lead at Figma and Adobe.",
    image: "👩‍🎨",
  },
  {
    name: "David Park",
    role: "Head of Engineering",
    bio: "Full-stack engineer and infrastructure expert. Built scalable systems at Netflix and Uber.",
    image: "👨‍🔧",
  },
]

const milestones = [
  {
    date: "2024",
    title: "Series A Funding",
    description: "Raised $15M led by Andreessen Horowitz to scale our AI voice technology.",
  },
  {
    date: "2023",
    title: "Product Launch",
    description: "Launched PodPoiesis to the public with 10,000+ creators in the first month.",
  },
  {
    date: "2023",
    title: "Beta Program",
    description: "Private beta with 500 content creators, achieving 95% satisfaction rating.",
  },
  {
    date: "2022",
    title: "Company Founded",
    description: "Started PodPoiesis with a mission to democratize audio content creation.",
  },
]

const values = [
  {
    icon: "🎯",
    title: "Creator-First",
    description: "Every decision we make starts with asking: 'How does this help creators succeed?'",
  },
  {
    icon: "🔒",
    title: "Privacy by Design",
    description: "Your content is yours. We never use your data for training or share it with third parties.",
  },
  {
    icon: "⚡",
    title: "Innovation",
    description: "We push the boundaries of what's possible with AI voice technology and user experience.",
  },
  {
    icon: "🌍",
    title: "Accessibility",
    description: "Making information accessible through audio, breaking down barriers to content consumption.",
  },
]

const stats = [
  { label: "Content Creators", value: "50,000+" },
  { label: "Audio Hours Generated", value: "2M+" },
  { label: "Countries Served", value: "120+" },
  { label: "Team Members", value: "45" },
]

export default function AboutPage() {
  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button variant="outline" asChild>
        <Link href="/contact">Contact Us</Link>
      </Button>
      <Button asChild className="group">
        <Link href="/pricing">
          Start Creating
          <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </Button>
    </div>
  )

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-8">
      <PageHeader
        title="About PodPoiesis"
        description="We're on a mission to democratize audio content creation, making it possible for anyone to transform their ideas into engaging audio experiences."
        badge="Our Story"
        icon="🎙️"
        actions={actions}
      />

      <div className="mt-16 space-y-20">
        {/* Mission Statement */}
        <section className="text-center">
          <div className="mx-auto max-w-3xl space-y-6">
            <h2 className="text-3xl font-semibold">Bringing Words to Life</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              In a world overflowing with written content, we believe everyone deserves to consume information 
              in the way that works best for them. PodPoiesis transforms any text into premium audio experiences, 
              making content accessible, portable, and engaging for busy professionals, learners, and creators.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section>
          <div className="grid gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Values */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold">Our Values</h2>
            <p className="mt-2 text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card key={value.title} className="text-center">
                <CardHeader>
                  <div className="text-4xl mb-2">{value.icon}</div>
                  <CardTitle className="text-lg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold">Meet Our Team</h2>
            <p className="mt-2 text-muted-foreground">
              The passionate people building the future of audio content
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <Card key={member.name} className="text-center">
                <CardHeader>
                  <div className="text-6xl mb-4">{member.image}</div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <Badge variant="secondary">{member.role}</Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold">Our Journey</h2>
            <p className="mt-2 text-muted-foreground">
              Key milestones in our mission to transform content creation
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border transform -translate-x-1/2 hidden md:block" />
            
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 top-6 w-4 h-4 bg-primary rounded-full transform -translate-x-1/2 -translate-y-1/2 hidden md:block" />
                  
                  <div className={`md:grid md:grid-cols-2 md:gap-8 ${index % 2 === 0 ? '' : 'md:text-right'}`}>
                    <div className={index % 2 === 0 ? 'md:order-1' : 'md:order-2'}>
                      <Card>
                        <CardHeader>
                          <Badge variant="outline" className="w-fit">{milestone.date}</Badge>
                          <CardTitle className="text-lg">{milestone.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{milestone.description}</p>
                        </CardContent>
                      </Card>
                    </div>
                    <div className={`hidden md:block ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold">Our Technology</h2>
            <p className="mt-2 text-muted-foreground">
              Cutting-edge AI and infrastructure powering your content
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="text-3xl mb-2">🧠</div>
                <CardTitle>Advanced AI Models</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Our proprietary AI models are trained on diverse datasets to understand context, 
                  emotion, and pacing for natural-sounding narration.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="text-3xl mb-2">⚡</div>
                <CardTitle>Lightning Fast Processing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Distributed processing infrastructure ensures your audio is generated quickly, 
                  even during peak usage times.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="text-3xl mb-2">🔐</div>
                <CardTitle>Enterprise Security</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  End-to-end encryption, SOC 2 compliance, and zero-trust architecture 
                  keep your content secure and private.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Investors */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold">Backed by the Best</h2>
            <p className="mt-2 text-muted-foreground">
              Supported by leading investors who believe in our mission
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            <div className="text-xl font-semibold">Andreessen Horowitz</div>
            <div className="text-xl font-semibold">Sequoia Capital</div>
            <div className="text-xl font-semibold">First Round</div>
            <div className="text-xl font-semibold">Bessemer Ventures</div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold mb-4">Join Our Mission</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Whether you're a content creator, educator, or business professional, 
                we'd love to help you bring your ideas to life through audio.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button size="lg" asChild className="group">
                  <Link href="/auth/signup">
                    Start Creating Today
                    <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/contact">Get in Touch</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}

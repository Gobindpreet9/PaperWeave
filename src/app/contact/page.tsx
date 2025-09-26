"use client"

import Link from "next/link"
import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { PageHeader } from "@/components/shared/page-header"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "general",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 2000)
  }

  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button variant="outline" asChild>
        <Link href="/help">Help Center</Link>
      </Button>
      <Button asChild className="group">
        <Link href="mailto:support@podpoiesis.com">
          Email Direct
          <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </Button>
    </div>
  )

  if (isSubmitted) {
    return (
      <div className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-8">
        <div className="text-center space-y-6">
          <div className="text-6xl">✅</div>
          <h1 className="text-3xl font-semibold">Message Sent!</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Thanks for reaching out! We've received your message and will get back to you within 24 hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button asChild>
              <Link href="/">Back to Home</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/help">Browse Help Center</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-8">
      <PageHeader
        title="Contact Us"
        description="Get in touch with our team. We're here to help with questions, feedback, or partnership opportunities."
        badge="Support"
        icon="📞"
        actions={actions}
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr,400px]">
        {/* Contact Form */}
        <Card>
          <CardHeader>
            <CardTitle>Send us a message</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Your full name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="company">Company (optional)</Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                  placeholder="Your company name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject *</Label>
                <Select value={formData.subject} onValueChange={(value) => setFormData(prev => ({ ...prev, subject: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General Inquiry</SelectItem>
                    <SelectItem value="support">Technical Support</SelectItem>
                    <SelectItem value="billing">Billing & Account</SelectItem>
                    <SelectItem value="partnership">Partnership</SelectItem>
                    <SelectItem value="press">Press & Media</SelectItem>
                    <SelectItem value="feedback">Feedback</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="Tell us how we can help..."
                />
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <div className="space-y-6">
          {/* Quick Contact */}
          <Card>
            <CardHeader>
              <CardTitle>Get Help Faster</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="text-2xl">💬</div>
                <div>
                  <p className="font-medium">Live Chat</p>
                  <p className="text-sm text-muted-foreground">Available Mon-Fri, 9AM-5PM EST</p>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                Start Chat
              </Button>
            </CardContent>
          </Card>

          {/* Contact Methods */}
          <Card>
            <CardHeader>
              <CardTitle>Other Ways to Reach Us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="text-xl">📧</div>
                  <div>
                    <p className="font-medium">Email Support</p>
                    <Link href="mailto:support@podpoiesis.com" className="text-sm text-primary hover:underline">
                      support@podpoiesis.com
                    </Link>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="text-xl">💼</div>
                  <div>
                    <p className="font-medium">Business Inquiries</p>
                    <Link href="mailto:business@podpoiesis.com" className="text-sm text-primary hover:underline">
                      business@podpoiesis.com
                    </Link>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="text-xl">📰</div>
                  <div>
                    <p className="font-medium">Press & Media</p>
                    <Link href="mailto:press@podpoiesis.com" className="text-sm text-primary hover:underline">
                      press@podpoiesis.com
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Office Info */}
          <Card>
            <CardHeader>
              <CardTitle>Our Office</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="font-medium">PodPoiesis Inc.</p>
                <p className="text-sm text-muted-foreground">
                  123 Innovation Drive<br />
                  San Francisco, CA 94105<br />
                  United States
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Response Times */}
          <Card>
            <CardHeader>
              <CardTitle>Response Times</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Live Chat</span>
                <Badge variant="default">Instant</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Email Support</span>
                <Badge variant="secondary">&lt; 24 hours</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Business Inquiries</span>
                <Badge variant="secondary">&lt; 48 hours</Badge>
              </div>
            </CardContent>
          </Card>

          {/* FAQ Link */}
          <Card>
            <CardHeader>
              <CardTitle>Before You Contact Us</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Many questions can be answered quickly in our help center.
              </p>
              <Button variant="outline" asChild className="w-full">
                <Link href="/help">Browse FAQ</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

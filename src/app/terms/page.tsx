import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { PageHeader } from "@/components/shared/page-header"

export default function TermsPage() {
  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button variant="outline" asChild>
        <Link href="/contact">Questions?</Link>
      </Button>
      <Button asChild className="group">
        <Link href="/privacy">
          Privacy Policy
          <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </Button>
    </div>
  )

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-8">
      <PageHeader
        title="Terms of Service"
        description="The terms and conditions that govern your use of PodPoiesis services."
        badge="Legal"
        icon="📋"
        actions={actions}
        extra={
          <div className="text-sm text-muted-foreground">
            <p><strong>Last updated:</strong> January 15, 2024</p>
            <p><strong>Effective date:</strong> January 15, 2024</p>
          </div>
        }
      />

      <div className="mt-12 space-y-8">
        {/* Quick Summary */}
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle>Terms Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-3 md:grid-cols-3">
              <div className="text-center">
                <div className="text-2xl mb-2">✅</div>
                <p className="text-sm font-medium">You Own Your Content</p>
                <p className="text-xs text-muted-foreground">We never claim rights to your uploads</p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🎯</div>
                <p className="text-sm font-medium">Fair Use Policy</p>
                <p className="text-xs text-muted-foreground">Use our service responsibly</p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">💳</div>
                <p className="text-sm font-medium">Clear Billing</p>
                <p className="text-xs text-muted-foreground">No hidden fees or surprises</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Table of Contents */}
        <Card>
          <CardHeader>
            <CardTitle>Table of Contents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 md:grid-cols-2">
              <Link href="#acceptance" className="text-sm text-primary hover:underline">
                1. Acceptance of Terms
              </Link>
              <Link href="#service-description" className="text-sm text-primary hover:underline">
                2. Service Description
              </Link>
              <Link href="#user-accounts" className="text-sm text-primary hover:underline">
                3. User Accounts
              </Link>
              <Link href="#acceptable-use" className="text-sm text-primary hover:underline">
                4. Acceptable Use
              </Link>
              <Link href="#content-ownership" className="text-sm text-primary hover:underline">
                5. Content Ownership
              </Link>
              <Link href="#billing-payments" className="text-sm text-primary hover:underline">
                6. Billing & Payments
              </Link>
              <Link href="#service-availability" className="text-sm text-primary hover:underline">
                7. Service Availability
              </Link>
              <Link href="#limitation-liability" className="text-sm text-primary hover:underline">
                8. Limitation of Liability
              </Link>
              <Link href="#termination" className="text-sm text-primary hover:underline">
                9. Termination
              </Link>
              <Link href="#contact" className="text-sm text-primary hover:underline">
                10. Contact Information
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <div className="space-y-12 prose prose-neutral dark:prose-invert max-w-none">
          <section id="acceptance">
            <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground">
              By accessing or using PodPoiesis ("Service"), you agree to be bound by these Terms of Service ("Terms"). 
              If you disagree with any part of these terms, you may not access the Service.
            </p>
            <p className="text-muted-foreground">
              These Terms apply to all visitors, users, and others who access or use the Service.
            </p>
          </section>

          <Separator />

          <section id="service-description">
            <h2 className="text-2xl font-semibold mb-4">2. Service Description</h2>
            <p className="text-muted-foreground">
              PodPoiesis is an AI-powered platform that converts text documents and web content into audio files 
              using advanced text-to-speech technology. Our Service includes:
            </p>
            <ul className="space-y-1 text-muted-foreground mt-4">
              <li>• Document and URL processing for audio generation</li>
              <li>• Multiple voice options and audio formats</li>
              <li>• Content management and organization tools</li>
              <li>• RSS feed generation for content distribution</li>
              <li>• API access for automation (Professional plans)</li>
            </ul>
          </section>

          <Separator />

          <section id="user-accounts">
            <h2 className="text-2xl font-semibold mb-4">3. User Accounts</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-2">Account Registration</h3>
                <p className="text-muted-foreground">
                  You must provide accurate, complete, and current information when creating your account. 
                  You are responsible for safeguarding your password and all activities under your account.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Account Security</h3>
                <p className="text-muted-foreground">
                  You must notify us immediately of any unauthorized use of your account. We cannot be 
                  liable for any loss arising from unauthorized use of your account.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Age Requirements</h3>
                <p className="text-muted-foreground">
                  You must be at least 13 years old to use our Service. Users under 18 require parental consent.
                </p>
              </div>
            </div>
          </section>

          <Separator />

          <section id="acceptable-use">
            <h2 className="text-2xl font-semibold mb-4">4. Acceptable Use</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-2">Permitted Uses</h3>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Converting your own content or content you have rights to use</li>
                  <li>• Creating audio for personal, educational, or commercial purposes</li>
                  <li>• Sharing generated content through our RSS feed feature</li>
                  <li>• Using our API for legitimate automation purposes</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Prohibited Uses</h3>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Uploading content you don't have rights to use</li>
                  <li>• Creating content that violates copyright or other intellectual property rights</li>
                  <li>• Generating harmful, illegal, or offensive content</li>
                  <li>• Using the Service to spam or harass others</li>
                  <li>• Attempting to reverse engineer or compromise our systems</li>
                  <li>• Reselling or redistributing our Service without authorization</li>
                </ul>
              </div>
            </div>

            <Card className="mt-6 border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/20">
              <CardContent className="p-4">
                <p className="text-sm">
                  <strong>Content Responsibility:</strong> You are solely responsible for the content you upload 
                  and generate. We reserve the right to remove content that violates these terms.
                </p>
              </CardContent>
            </Card>
          </section>

          <Separator />

          <section id="content-ownership">
            <h2 className="text-2xl font-semibold mb-4">5. Content Ownership</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-2">Your Content</h3>
                <p className="text-muted-foreground">
                  You retain all rights to content you upload to our Service. By using our Service, you grant us 
                  a limited license to process your content solely for the purpose of generating audio files.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Generated Audio</h3>
                <p className="text-muted-foreground">
                  You own the audio files generated from your content. We do not claim any ownership rights 
                  to your generated audio files.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Our Intellectual Property</h3>
                <p className="text-muted-foreground">
                  The Service, including our AI models, software, and technology, remains our intellectual property. 
                  You may not copy, modify, or distribute our technology.
                </p>
              </div>
            </div>
          </section>

          <Separator />

          <section id="billing-payments">
            <h2 className="text-2xl font-semibold mb-4">6. Billing & Payments</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-2">Subscription Plans</h3>
                <p className="text-muted-foreground">
                  We offer various subscription plans with different features and usage limits. 
                  Current pricing is available on our pricing page and may change with notice.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Payment Terms</h3>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Subscriptions are billed monthly or annually in advance</li>
                  <li>• All fees are non-refundable except as required by law</li>
                  <li>• Failed payments may result in service suspension</li>
                  <li>• You can cancel your subscription at any time</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Usage Limits</h3>
                <p className="text-muted-foreground">
                  Each plan includes specific usage limits. Exceeding these limits may require an upgrade 
                  or additional credit purchases.
                </p>
              </div>
            </div>
          </section>

          <Separator />

          <section id="service-availability">
            <h2 className="text-2xl font-semibold mb-4">7. Service Availability</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-2">Service Level</h3>
                <p className="text-muted-foreground">
                  We strive to maintain high service availability but cannot guarantee uninterrupted service. 
                  We may perform maintenance that temporarily affects service availability.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Service Changes</h3>
                <p className="text-muted-foreground">
                  We reserve the right to modify or discontinue the Service with reasonable notice. 
                  We will provide migration tools for significant changes when possible.
                </p>
              </div>
            </div>
          </section>

          <Separator />

          <section id="limitation-liability">
            <h2 className="text-2xl font-semibold mb-4">8. Limitation of Liability</h2>
            
            <div className="space-y-4">
              <p className="text-muted-foreground">
                To the maximum extent permitted by law, PodPoiesis shall not be liable for any indirect, 
                incidental, special, consequential, or punitive damages, including loss of profits, data, 
                use, or goodwill.
              </p>

              <p className="text-muted-foreground">
                Our total liability to you for all claims shall not exceed the amount paid by you to 
                PodPoiesis in the 12 months preceding the claim.
              </p>

              <Card className="border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/20">
                <CardContent className="p-4">
                  <p className="text-sm">
                    <strong>Important:</strong> Some jurisdictions do not allow the exclusion of certain warranties 
                    or limitation of liability. In such jurisdictions, our liability is limited to the greatest 
                    extent permitted by law.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          <Separator />

          <section id="termination">
            <h2 className="text-2xl font-semibold mb-4">9. Termination</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-2">Termination by You</h3>
                <p className="text-muted-foreground">
                  You may terminate your account at any time through your account settings. Upon termination, 
                  your right to use the Service ceases immediately.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Termination by Us</h3>
                <p className="text-muted-foreground">
                  We may terminate or suspend your account immediately for violations of these Terms or 
                  for any other reason with reasonable notice.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Effect of Termination</h3>
                <p className="text-muted-foreground">
                  Upon termination, we will delete your account data according to our Privacy Policy. 
                  You should download any content you wish to retain before termination.
                </p>
              </div>
            </div>
          </section>

          <Separator />

          <section id="contact">
            <h2 className="text-2xl font-semibold mb-4">10. Contact Information</h2>
            
            <div className="space-y-4">
              <p className="text-muted-foreground">
                If you have questions about these Terms, please contact us:
              </p>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h3 className="text-lg font-medium mb-2">Legal Team</h3>
                  <p className="text-sm text-muted-foreground">
                    Email: <Link href="mailto:legal@podpoiesis.com" className="text-primary hover:underline">legal@podpoiesis.com</Link><br />
                    Response time: Within 5 business days
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2">Mailing Address</h3>
                  <p className="text-sm text-muted-foreground">
                    PodPoiesis Inc.<br />
                    Attn: Legal Department<br />
                    123 Innovation Drive<br />
                    San Francisco, CA 94105
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <Card>
          <CardContent className="p-6">
            <div className="text-center space-y-4">
              <p className="text-sm text-muted-foreground">
                These Terms of Service may be updated periodically. We'll notify you of significant changes 
                via email or through our service. Continued use constitutes acceptance of updated terms.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button variant="outline" asChild>
                  <Link href="/privacy">Privacy Policy</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/contact">Contact Legal Team</Link>
                </Button>
                <Button asChild>
                  <Link href="/auth/signup">Accept & Get Started</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

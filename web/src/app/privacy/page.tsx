import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { PageHeader } from "@/components/shared/page-header"

export default function PrivacyPage() {
  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button variant="outline" asChild>
        <Link href="/contact">Questions?</Link>
      </Button>
      <Button asChild className="group">
        <Link href="/terms">
          Terms of Service
          <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </Button>
    </div>
  )

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-8">
      <PageHeader
        title="Privacy Policy"
        description="How we collect, use, and protect your personal information when you use PodPoiesis."
        badge="Legal"
        icon="🔒"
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
            <CardTitle>Privacy at a Glance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-3 md:grid-cols-3">
              <div className="text-center">
                <div className="text-2xl mb-2">🔒</div>
                <p className="text-sm font-medium">Your Content is Private</p>
                <p className="text-xs text-muted-foreground">We never use your content for AI training</p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🗑️</div>
                <p className="text-sm font-medium">You Control Your Data</p>
                <p className="text-xs text-muted-foreground">Delete your data anytime</p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🛡️</div>
                <p className="text-sm font-medium">Enterprise Security</p>
                <p className="text-xs text-muted-foreground">SOC 2 compliant infrastructure</p>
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
              <Link href="#information-we-collect" className="text-sm text-primary hover:underline">
                1. Information We Collect
              </Link>
              <Link href="#how-we-use-information" className="text-sm text-primary hover:underline">
                2. How We Use Information
              </Link>
              <Link href="#information-sharing" className="text-sm text-primary hover:underline">
                3. Information Sharing
              </Link>
              <Link href="#data-security" className="text-sm text-primary hover:underline">
                4. Data Security
              </Link>
              <Link href="#your-rights" className="text-sm text-primary hover:underline">
                5. Your Rights
              </Link>
              <Link href="#contact-us" className="text-sm text-primary hover:underline">
                6. Contact Us
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <div className="space-y-12 prose prose-neutral dark:prose-invert max-w-none">
          <section id="information-we-collect">
            <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
            
            <h3 className="text-lg font-medium mb-3">Information You Provide</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><strong>Account Information:</strong> Name, email address, password, and profile details</li>
              <li><strong>Content:</strong> Documents, text, and URLs you upload for audio generation</li>
              <li><strong>Payment Information:</strong> Billing details processed securely through Stripe</li>
              <li><strong>Communications:</strong> Messages you send to our support team</li>
            </ul>

            <h3 className="text-lg font-medium mb-3 mt-6">Information We Collect Automatically</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><strong>Usage Data:</strong> How you interact with our service, features used, and performance metrics</li>
              <li><strong>Device Information:</strong> Browser type, operating system, and device identifiers</li>
              <li><strong>Log Data:</strong> IP addresses, access times, and error logs for service improvement</li>
            </ul>
          </section>

          <Separator />

          <section id="how-we-use-information">
            <h2 className="text-2xl font-semibold mb-4">2. How We Use Information</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-2">Service Provision</h3>
                <p className="text-muted-foreground">
                  We use your information to provide, maintain, and improve our audio generation services, 
                  including processing your content and delivering generated audio files.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Communication</h3>
                <p className="text-muted-foreground">
                  We may contact you about service updates, security alerts, and support requests. 
                  Marketing communications are opt-in only.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Legal Compliance</h3>
                <p className="text-muted-foreground">
                  We may process information to comply with legal obligations, resolve disputes, 
                  and enforce our agreements.
                </p>
              </div>
            </div>

            <Card className="mt-6 border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/20">
              <CardContent className="p-4">
                <p className="text-sm">
                  <strong>Important:</strong> We never use your uploaded content to train our AI models or 
                  share it with third parties. Your content is processed solely to generate your audio files.
                </p>
              </CardContent>
            </Card>
          </section>

          <Separator />

          <section id="information-sharing">
            <h2 className="text-2xl font-semibold mb-4">3. Information Sharing</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-2">Service Providers</h3>
                <p className="text-muted-foreground">
                  We work with trusted third-party providers for hosting (AWS), payments (Stripe), 
                  and analytics (minimal, privacy-focused tools only).
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Legal Requirements</h3>
                <p className="text-muted-foreground">
                  We may disclose information if required by law, court order, or to protect our rights 
                  and the safety of our users.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Business Transfers</h3>
                <p className="text-muted-foreground">
                  In the event of a merger or acquisition, user information may be transferred as part 
                  of the business assets, subject to the same privacy protections.
                </p>
              </div>
            </div>
          </section>

          <Separator />

          <section id="data-security">
            <h2 className="text-2xl font-semibold mb-4">4. Data Security</h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-lg font-medium mb-2">Technical Safeguards</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• End-to-end encryption in transit and at rest</li>
                  <li>• Regular security audits and penetration testing</li>
                  <li>• Multi-factor authentication for team access</li>
                  <li>• Automated security monitoring</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-medium mb-2">Compliance</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• SOC 2 Type II certified</li>
                  <li>• GDPR compliant data processing</li>
                  <li>• CCPA compliant for California residents</li>
                  <li>• Regular compliance audits</li>
                </ul>
              </div>
            </div>

            <Card className="mt-6 border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950/20">
              <CardContent className="p-4">
                <p className="text-sm">
                  <strong>Data Retention:</strong> We retain your content only as long as necessary to provide 
                  our services. You can delete your content and account at any time from your settings.
                </p>
              </CardContent>
            </Card>
          </section>

          <Separator />

          <section id="your-rights">
            <h2 className="text-2xl font-semibold mb-4">5. Your Rights</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-2">Access and Control</h3>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• <strong>Access:</strong> View all personal information we have about you</li>
                  <li>• <strong>Correction:</strong> Update or correct your personal information</li>
                  <li>• <strong>Deletion:</strong> Delete your account and all associated data</li>
                  <li>• <strong>Portability:</strong> Export your data in a machine-readable format</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Communication Preferences</h3>
                <p className="text-muted-foreground">
                  You can opt out of marketing communications at any time. Service-related communications 
                  may continue as necessary for account management.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Exercise Your Rights</h3>
                <p className="text-muted-foreground">
                  Most rights can be exercised directly in your account settings. For additional requests, 
                  contact us at <Link href="mailto:privacy@podpoiesis.com" className="text-primary hover:underline">privacy@podpoiesis.com</Link>.
                </p>
              </div>
            </div>
          </section>

          <Separator />

          <section id="contact-us">
            <h2 className="text-2xl font-semibold mb-4">6. Contact Us</h2>
            
            <div className="space-y-4">
              <p className="text-muted-foreground">
                If you have questions about this Privacy Policy or our data practices, please contact us:
              </p>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h3 className="text-lg font-medium mb-2">Privacy Officer</h3>
                  <p className="text-sm text-muted-foreground">
                    Email: <Link href="mailto:privacy@podpoiesis.com" className="text-primary hover:underline">privacy@podpoiesis.com</Link><br />
                    Response time: Within 48 hours
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2">Mailing Address</h3>
                  <p className="text-sm text-muted-foreground">
                    PodPoiesis Inc.<br />
                    Attn: Privacy Officer<br />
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
                This Privacy Policy may be updated periodically. We'll notify you of significant changes 
                via email or through our service.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button variant="outline" asChild>
                  <Link href="/terms">Terms of Service</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/contact">Contact Us</Link>
                </Button>
                <Button asChild>
                  <Link href="/settings">Manage Privacy Settings</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

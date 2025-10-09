import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/shared/page-header"

const invoices = [
  {
    id: "INV-2024-001",
    date: "2024-01-15",
    amount: "$19.00",
    status: "paid",
    plan: "Creator Plan",
    period: "Jan 15 - Feb 15, 2024",
  },
  {
    id: "INV-2023-012",
    date: "2023-12-15",
    amount: "$19.00",
    status: "paid",
    plan: "Creator Plan",
    period: "Dec 15 - Jan 15, 2024",
  },
  {
    id: "INV-2023-011",
    date: "2023-11-15",
    amount: "$19.00",
    status: "paid",
    plan: "Creator Plan",
    period: "Nov 15 - Dec 15, 2023",
  },
  {
    id: "INV-2023-010",
    date: "2023-10-15",
    amount: "$19.00",
    status: "paid",
    plan: "Creator Plan",
    period: "Oct 15 - Nov 15, 2023",
  },
  {
    id: "INV-2023-009",
    date: "2023-09-15",
    amount: "$19.00",
    status: "paid",
    plan: "Creator Plan",
    period: "Sep 15 - Oct 15, 2023",
  },
]

const usageData = [
  { metric: "Audio Generations", used: 85, limit: 100, unit: "generations" },
  { metric: "Storage", used: 2.3, limit: 10, unit: "GB" },
  { metric: "RSS Feeds", used: 1, limit: 1, unit: "feeds" },
  { metric: "Team Members", used: 1, limit: 3, unit: "members" },
]

export default function BillingPage() {
  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button variant="outline" asChild>
        <Link href="/pricing">View Plans</Link>
      </Button>
      <Button asChild className="group">
        <Link href="/settings">
          Manage Settings
          <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </Button>
    </div>
  )

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-8">
      <PageHeader
        title="Billing & Usage"
        description="Manage your subscription, view usage statistics, and download invoices."
        badge="Account"
        icon="💳"
        actions={actions}
      />

      <div className="mt-12 space-y-8">
        {/* Current Plan */}
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Current Plan</span>
              <Badge className="bg-primary/20 text-primary">Active</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-semibold">Creator Plan</h3>
                <p className="text-muted-foreground">
                  Perfect for content creators and professionals
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">$19</div>
                <p className="text-sm text-muted-foreground">per month</p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Next billing date</p>
                <p className="font-medium">February 15, 2024</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Payment method</p>
                <p className="font-medium">•••• •••• •••• 4242</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button variant="outline">Change Plan</Button>
              <Button variant="outline">Update Payment Method</Button>
              <Button variant="outline">Cancel Subscription</Button>
            </div>
          </CardContent>
        </Card>

        {/* Usage Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>Usage This Month</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {usageData.map((item) => (
              <div key={item.metric} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{item.metric}</span>
                  <span className="text-sm text-muted-foreground">
                    {item.used} / {item.limit} {item.unit}
                  </span>
                </div>
                <Progress
                  value={(item.used / item.limit) * 100}
                  className="h-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{((item.used / item.limit) * 100).toFixed(0)}% used</span>
                  <span>
                    {item.limit - item.used} {item.unit} remaining
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-primary/10">
                  <span className="text-xs font-semibold text-primary">VISA</span>
                </div>
                <div>
                  <p className="font-medium">•••• •••• •••• 4242</p>
                  <p className="text-sm text-muted-foreground">Expires 12/25</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">Default</Badge>
                <Button variant="outline" size="sm">
                  Edit
                </Button>
              </div>
            </div>

            <Button variant="outline" className="w-full">
              Add New Payment Method
            </Button>
          </CardContent>
        </Card>

        {/* Billing History */}
        <Card>
          <CardHeader>
            <CardTitle>Billing History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Period</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="font-medium">{invoice.id}</TableCell>
                    <TableCell>{new Date(invoice.date).toLocaleDateString()}</TableCell>
                    <TableCell>{invoice.plan}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {invoice.period}
                    </TableCell>
                    <TableCell className="font-medium">{invoice.amount}</TableCell>
                    <TableCell>
                      <Badge
                        variant={invoice.status === "paid" ? "default" : "secondary"}
                        className="capitalize"
                      >
                        {invoice.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Credits & Add-ons */}
        <div className="grid gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Credit Balance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">375</div>
                <p className="text-sm text-muted-foreground">Credits remaining</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Monthly allowance</span>
                  <span>100 credits</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Rollover from last month</span>
                  <span>275 credits</span>
                </div>
                <Separator />
                <div className="flex justify-between font-medium">
                  <span>Total available</span>
                  <span>375 credits</span>
                </div>
              </div>

              <Button className="w-full">
                Buy Additional Credits
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Available Add-ons</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Priority Processing</p>
                    <p className="text-sm text-muted-foreground">2x faster generation</p>
                  </div>
                  <Button variant="outline" size="sm">
                    $5/month
                  </Button>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Extra Storage</p>
                    <p className="text-sm text-muted-foreground">+50GB cloud storage</p>
                  </div>
                  <Button variant="outline" size="sm">
                    $10/month
                  </Button>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Voice Cloning</p>
                    <p className="text-sm text-muted-foreground">Custom voice training</p>
                  </div>
                  <Button variant="outline" size="sm">
                    $25/month
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Support */}
        <Card>
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="text-center">
                <div className="mb-2 text-2xl">📧</div>
                <h4 className="font-medium">Email Support</h4>
                <p className="text-sm text-muted-foreground">
                  Get help with billing questions
                </p>
                <Button variant="outline" size="sm" className="mt-2" asChild>
                  <Link href="/contact">Contact Support</Link>
                </Button>
              </div>
              
              <div className="text-center">
                <div className="mb-2 text-2xl">📚</div>
                <h4 className="font-medium">Documentation</h4>
                <p className="text-sm text-muted-foreground">
                  Learn about plans and billing
                </p>
                <Button variant="outline" size="sm" className="mt-2" asChild>
                  <Link href="/help">View Docs</Link>
                </Button>
              </div>

              <div className="text-center">
                <div className="mb-2 text-2xl">💬</div>
                <h4 className="font-medium">Live Chat</h4>
                <p className="text-sm text-muted-foreground">
                  Chat with our billing team
                </p>
                <Button variant="outline" size="sm" className="mt-2">
                  Start Chat
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

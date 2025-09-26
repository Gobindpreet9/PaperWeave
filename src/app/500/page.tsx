"use client"

import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ServerErrorPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-lg text-center">
        <div className="text-8xl mb-8">⚠️</div>
        <h1 className="text-6xl font-bold text-destructive mb-4">500</h1>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Server Error</h2>
        <p className="text-muted-foreground mb-8">
          Something went wrong on our end. Our team has been notified and is working to fix the issue.
        </p>

        {/* System Status */}
        <Card className="mb-8 text-left">
          <CardHeader>
            <CardTitle className="text-lg">System Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Audio Generation</span>
              <Badge variant="destructive">Investigating</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">File Uploads</span>
              <Badge variant="default" className="bg-green-500">Operational</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">User Accounts</span>
              <Badge variant="default" className="bg-green-500">Operational</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">RSS Feeds</span>
              <Badge variant="secondary">Degraded</Badge>
            </div>
          </CardContent>
        </Card>

        {/* What to do */}
        <Card className="mb-8 text-left">
          <CardHeader>
            <CardTitle className="text-lg">What you can do</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-sm space-y-2">
              <p>• <strong>Wait a moment:</strong> Most issues resolve themselves within a few minutes</p>
              <p>• <strong>Try again:</strong> Refresh the page or retry your action</p>
              <p>• <strong>Check status:</strong> Visit our status page for real-time updates</p>
              <p>• <strong>Contact support:</strong> If the issue persists, let us know</p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button asChild className="group">
              <Link href="/">
                Go Home
                <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </Button>
              <Button variant="outline" onClick={() => window.location.reload()}>
                Try Again
              </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/contact">Contact Support</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/help">Help Center</Link>
            </Button>
            <Button variant="ghost" size="sm">
              <Link href="https://status.podpoiesis.com" target="_blank" rel="noopener noreferrer">
                Status Page
              </Link>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            Error ID: {Math.random().toString(36).substring(2, 15)}
            <br />
            <span className="text-xs">Please include this ID when contacting support</span>
          </p>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-4 text-sm text-muted-foreground">
        <Link href="/about" className="hover:text-primary">About</Link>
        <Link href="/privacy" className="hover:text-primary">Privacy</Link>
        <Link href="/terms" className="hover:text-primary">Terms</Link>
        <Link href="/contact" className="hover:text-primary">Contact</Link>
      </div>
    </div>
  )
}

import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md text-center">
        <div className="text-8xl mb-8">🎙️</div>
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Page Not Found</h2>
        <p className="text-muted-foreground mb-8">
          The page you're looking for doesn't exist. It might have been moved, deleted, or you entered the wrong URL.
        </p>

        <Card className="mb-8">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Popular Pages</h3>
            <div className="grid gap-2 text-sm">
              <Link href="/" className="text-primary hover:underline">
                🏠 Homepage
              </Link>
              <Link href="/upload" className="text-primary hover:underline">
                📄 Upload Content
              </Link>
              <Link href="/generate" className="text-primary hover:underline">
                🎤 Generate Audio
              </Link>
              <Link href="/library" className="text-primary hover:underline">
                📚 Audio Library
              </Link>
              <Link href="/pricing" className="text-primary hover:underline">
                💳 Pricing Plans
              </Link>
              <Link href="/help" className="text-primary hover:underline">
                ❓ Help Center
              </Link>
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
            <Button variant="outline" asChild>
              <Link href="/help">Get Help</Link>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            Still having trouble?{" "}
            <Link href="/contact" className="text-primary hover:underline">
              Contact our support team
            </Link>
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

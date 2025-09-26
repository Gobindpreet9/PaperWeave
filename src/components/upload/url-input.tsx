"use client"

import { useState } from "react"
import { Link, Loader2, CheckCircle, AlertCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

interface UrlInputProps {
  onUrlSubmitted?: (url: string, content: any) => void
}

interface ExtractedContent {
  title: string
  url: string
  wordCount: number
  estimatedReadTime: number
  favicon?: string
  status: 'processing' | 'success' | 'error'
}

export function UrlInput({ onUrlSubmitted }: UrlInputProps) {
  const [url, setUrl] = useState("")
  const [isExtracting, setIsExtracting] = useState(false)
  const [extractedContent, setExtractedContent] = useState<ExtractedContent | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url.trim()) return

    setIsExtracting(true)
    setExtractedContent({
      title: "Extracting content...",
      url,
      wordCount: 0,
      estimatedReadTime: 0,
      status: 'processing'
    })

    // Simulate article extraction
    setTimeout(() => {
      const mockContent = {
        title: "The Future of AI in Content Creation",
        url,
        wordCount: 2847,
        estimatedReadTime: 12,
        favicon: "📰",
        status: 'success' as const
      }
      
      setExtractedContent(mockContent)
      setIsExtracting(false)
      onUrlSubmitted?.(url, mockContent)
    }, 2000)
  }

  const clearContent = () => {
    setUrl("")
    setExtractedContent(null)
    setIsExtracting(false)
  }

  const isValidUrl = (urlString: string) => {
    try {
      new URL(urlString)
      return true
    } catch {
      return false
    }
  }

  return (
    <div className="space-y-6">
      {/* URL Input Form */}
      <Card className="border-border/50 bg-background/40">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Link className="h-5 w-5 text-primary" />
            Extract from URL
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="url-input">Article or webpage URL</Label>
              <div className="flex gap-2">
                <Input
                  id="url-input"
                  type="url"
                  placeholder="https://example.com/article"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  disabled={isExtracting}
                  className="flex-1"
                />
                <Button
                  type="submit"
                  disabled={!url.trim() || !isValidUrl(url) || isExtracting}
                  className="group"
                >
                  {isExtracting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Extracting
                    </>
                  ) : (
                    <>
                      <Link className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                      Extract
                    </>
                  )}
                </Button>
              </div>
              {url && !isValidUrl(url) && (
                <p className="text-xs text-destructive">
                  Please enter a valid URL starting with http:// or https://
                </p>
              )}
            </div>

            <div className="rounded-lg border border-border/30 bg-muted/30 p-3">
              <p className="text-xs text-muted-foreground">
                <strong>Supported sites:</strong> Articles from news sites, blogs, Medium, Substack, and most web pages with readable content.
              </p>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Extracted Content Preview */}
      {extractedContent && (
        <Card className="border-border/50 bg-background/40">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              {extractedContent.favicon && (
                <div className="text-3xl">{extractedContent.favicon}</div>
              )}
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-semibold text-foreground truncate">
                    {extractedContent.title}
                  </h3>
                  <Badge
                    variant={
                      extractedContent.status === 'success' ? 'default' :
                      extractedContent.status === 'error' ? 'destructive' : 'secondary'
                    }
                    className="text-xs"
                  >
                    {extractedContent.status === 'success' && <CheckCircle className="mr-1 h-3 w-3" />}
                    {extractedContent.status === 'error' && <AlertCircle className="mr-1 h-3 w-3" />}
                    {extractedContent.status === 'processing' && <Loader2 className="mr-1 h-3 w-3 animate-spin" />}
                    {extractedContent.status === 'success' ? 'Ready' :
                     extractedContent.status === 'error' ? 'Failed' : 'Processing'}
                  </Badge>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3 truncate">
                  {extractedContent.url}
                </p>

                {extractedContent.status === 'success' && (
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{extractedContent.wordCount.toLocaleString()} words</span>
                    <span>•</span>
                    <span>{extractedContent.estimatedReadTime} min read</span>
                    <span>•</span>
                    <span>~{Math.ceil(extractedContent.wordCount / 150)} min audio</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                {extractedContent.status === 'success' && (
                  <Button size="sm" className="group">
                    Generate Audio
                    <span className="ml-1 transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearContent}
                  className="text-muted-foreground hover:text-foreground"
                >
                  Clear
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

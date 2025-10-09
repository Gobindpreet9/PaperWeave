"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/shared/page-header"
import { FileUploadZone, type FileWithPreview } from "@/components/upload/file-upload-zone"
import { UrlInput } from "@/components/upload/url-input"
import type { UploadedSource } from "@/types/uploads"

const supportedFormats = [
  {
    type: "PDF Documents",
    description: "Research papers, reports, books, and articles",
    formats: [".pdf"],
    icon: "📄"
  },
  {
    type: "Word Documents", 
    description: "Microsoft Word documents and drafts",
    formats: [".docx"],
    icon: "📝"
  },
  {
    type: "E-books",
    description: "EPUB format books and publications",
    formats: [".epub"],
    icon: "📖"
  },
  {
    type: "Text Files",
    description: "Plain text documents and notes",
    formats: [".txt"],
    icon: "📋"
  }
]

const processingSteps = [
  {
    step: 1,
    title: "Content extraction",
    description: "Extract and clean text while preserving structure"
  },
  {
    step: 2,
    title: "Chapter detection",
    description: "Identify table of contents and section breaks"
  },
  {
    step: 3,
    title: "Ready for audio",
    description: "Content prepared for voice generation"
  }
]

type FeedbackTone = "success" | "error"

interface ExtractedArticleSummary {
  title: string
  url: string
  wordCount: number
  estimatedReadTime: number
  status: "processing" | "success" | "error"
}

const MAX_TEXT_CHARS = 200_000
const AVERAGE_WORDS_PER_MINUTE = 150

type UploadStatus = UploadedSource["status"]

interface ParsedFileResult {
  content: string
  wordCount?: number
  estimatedDurationMinutes?: number
  status: UploadStatus
  description: string
  mimeType?: string
  metadata?: Record<string, unknown>
}

const normalizeText = (text: string) => text.replace(/\r\n?/g, "\n").trim()

const countWords = (text: string) => {
  if (!text) return 0
  return text.trim().split(/\s+/).filter(Boolean).length
}

const estimateDurationMinutes = (wordCount: number) => {
  if (wordCount <= 0) return undefined
  return Math.max(1, Math.round(wordCount / AVERAGE_WORDS_PER_MINUTE))
}

async function extractFileContent(file: File): Promise<ParsedFileResult> {
  const extension = file.name?.split(".").pop()?.toLowerCase() ?? ""
  const isPlainText = file.type.startsWith("text/") || ["txt", "md", "csv", "json"].includes(extension)

  if (isPlainText) {
    try {
      let raw = await file.text()
      raw = normalizeText(raw)

      let truncated = false
      if (raw.length > MAX_TEXT_CHARS) {
        raw = raw.slice(0, MAX_TEXT_CHARS)
        truncated = true
      }

      const wordCount = countWords(raw)
      const metadata: Record<string, unknown> = {
        parser: "plain-text",
      }
      if (extension) metadata.extension = extension
      if (truncated) metadata.truncatedTo = MAX_TEXT_CHARS

      return {
        content: raw,
        wordCount,
        estimatedDurationMinutes: estimateDurationMinutes(wordCount),
        status: "ready",
        description: truncated
          ? `Uploaded file ${file.name} (content truncated to ${MAX_TEXT_CHARS.toLocaleString()} chars)`
          : `Uploaded file ${file.name}`,
        mimeType: file.type || undefined,
        metadata,
      }
    } catch (error) {
      const metadata: Record<string, unknown> = {
        parser: "plain-text",
        extension,
      }
      if (error instanceof Error) {
        metadata.error = error.message
      }

      return {
        content: "",
        status: "error",
        description: `Unable to read ${file.name}. Check the console for details.`,
        mimeType: file.type || undefined,
        metadata,
      }
    }
  }

  const metadata: Record<string, unknown> = {
    parser: "pending",
  }
  if (extension) metadata.extension = extension
  if (file.type) metadata.originalMime = file.type

  return {
    content: "",
    status: "processing",
    description: `Parser support queued for ${extension ? `${extension.toUpperCase()} file` : "uploaded file"}.` ,
    mimeType: file.type || undefined,
    metadata,
  }
}

export default function UploadPage() {
  const [feedback, setFeedback] = useState<{ message: string; tone: FeedbackTone } | null>(null)
  const feedbackTimeout = useRef<NodeJS.Timeout | null>(null)

  const showFeedback = useCallback((message: string, tone: FeedbackTone) => {
    if (feedbackTimeout.current) {
      clearTimeout(feedbackTimeout.current)
    }
    setFeedback({ message, tone })
    feedbackTimeout.current = setTimeout(() => setFeedback(null), 4000)
  }, [])

  useEffect(() => {
    return () => {
      if (feedbackTimeout.current) {
        clearTimeout(feedbackTimeout.current)
      }
    }
  }, [])

  const persistUpload = useCallback(async (payload: Record<string, unknown>) => {
    const response = await fetch("/api/uploads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      throw new Error(typeof data.error === "string" ? data.error : "Failed to save upload")
    }
    return data.upload as UploadedSource
  }, [])

  const handleFilesSelected = useCallback(async (selectedFiles: FileWithPreview[]) => {
    if (!selectedFiles.length) return

    try {
      await Promise.all(
        selectedFiles.map(async (file) => {
          const fileName = file.name ?? "Untitled document"
          const title = fileName.replace(/\.[^/.]+$/, "") || "Untitled document"
          const parsed = await extractFileContent(file)
          const metadata: Record<string, unknown> = {
            originalFilename: fileName,
          }
          if (parsed.metadata) {
            Object.assign(metadata, parsed.metadata)
          }

          await persistUpload({
            filename: fileName,
            title,
            description: parsed.description,
            content: parsed.content,
            mimeType: parsed.mimeType ?? (file.type || undefined),
            sizeBytes: file.size,
            wordCount: parsed.wordCount,
            estimatedDurationMinutes: parsed.estimatedDurationMinutes,
            status: parsed.status,
            sourceType: "file",
            metadata,
          })
        }),
      )

      showFeedback(
        `${selectedFiles.length} file${selectedFiles.length > 1 ? "s" : ""} ready on the Generate page.`,
        "success",
      )
    } catch (error) {
      console.error(error)
      showFeedback(
        error instanceof Error ? error.message : "Unable to save uploaded files",
        "error",
      )
    }
  }, [persistUpload, showFeedback])

  const handleUrlSubmitted = useCallback(async (url: string, extracted: ExtractedArticleSummary) => {
    try {
      await persistUpload({
        filename: extracted.title || url,
        title: extracted.title || url,
        description: `URL submitted on ${new Date().toLocaleDateString()}`,
        content: extracted.status === "success"
          ? `Placeholder transcription for “${extracted.title}”. Connect the content extractor to populate full text.`
          : `Content extraction still processing for ${url}.`,
        sizeBytes: Math.max(0, Math.round((extracted.wordCount || 600) * 6)),
        wordCount: extracted.wordCount || undefined,
        estimatedDurationMinutes: extracted.estimatedReadTime || undefined,
        status: extracted.status === "success" ? "ready" : "processing",
        sourceType: "url",
        metadata: {
          originalUrl: url,
        },
      })

      showFeedback(`Saved article “${extracted.title}” for audio generation.`, "success")
    } catch (error) {
      console.error(error)
      showFeedback(
        error instanceof Error ? error.message : "Unable to save extracted article",
        "error",
      )
    }
  }, [persistUpload, showFeedback])

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-8">
      <PageHeader
        title="Upload Your Content"
        description="Transform any document or article into premium audio. Upload files or paste URLs to get started."
        badge="Content Ingestion"
        icon="📄"
      />

      <div className="mt-12 space-y-12">
        {/* File Upload Section */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-foreground">Upload Documents</h2>
            <p className="text-muted-foreground">
              Drag and drop your files or click to browse. We support multiple document formats.
            </p>
          </div>

          <FileUploadZone onFilesSelected={handleFilesSelected} />

          {feedback && (
            <div
              className={`rounded-md border px-3 py-2 text-sm ${
                feedback.tone === "success"
                  ? "border-emerald-500/40 text-emerald-600"
                  : "border-destructive/40 text-destructive"
              }`}
            >
              {feedback.message}
            </div>
          )}
        </section>

        <div className="flex items-center gap-4">
          <Separator className="flex-1" />
          <span className="text-sm text-muted-foreground font-medium">OR</span>
          <Separator className="flex-1" />
        </div>

        {/* URL Input Section */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-foreground">Extract from Web</h2>
            <p className="text-muted-foreground">
              Paste any article URL and we&apos;ll automatically extract the main content.
            </p>
          </div>
          
          <UrlInput onUrlSubmitted={handleUrlSubmitted} />
        </section>

        {/* Information Cards */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Supported Formats */}
          <Card className="border-border/50 bg-background/40">
            <CardHeader>
              <CardTitle className="text-xl">Supported Formats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {supportedFormats.map((format) => (
                <div key={format.type} className="flex items-start gap-3">
                  <div className="text-2xl">{format.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-foreground">{format.type}</h4>
                      <Badge variant="outline" className="text-xs">
                        {format.formats.join(", ")}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {format.description}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Processing Steps */}
          <Card className="border-border/50 bg-background/40">
            <CardHeader>
              <CardTitle className="text-xl">How It Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {processingSteps.map((step) => (
                <div key={step.step} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-semibold">
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground mb-1">
                      {step.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
"use client"

import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"

import { Loader2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { PageHeader } from "@/components/shared/page-header"
import type { GenerationRecord } from "@/types/audio"
import type { UploadedSource } from "@/types/uploads"

interface SourceOption {
  id: string
  title: string
  typeLabel: string
  status: "ready" | "processing" | "error"
  description?: string
  wordCount?: number
  estimatedDurationLabel?: string
  content: string
  createdAt?: string
  sourceKind: "file" | "url" | "demo"
}

const fallbackSources: SourceOption[] = [
  {
    id: "demo-1",
    title: "The Future of AI in Healthcare",
    typeLabel: "Demo PDF",
    status: "ready",
    description: "Comprehensive analysis of AI-driven diagnostics and patient-care ecosystems.",
    wordCount: 12500,
    estimatedDurationLabel: "45 min",
    content:
      "Artificial intelligence is reshaping clinical workflows, from diagnostics to triage. This report explores adoption patterns, regulatory hurdles, and ethical considerations facing health systems over the next five years.",
    createdAt: undefined,
    sourceKind: "demo",
  },
  {
    id: "demo-2",
    title: "Market Analysis Q4 2024",
    typeLabel: "Demo DOCX",
    status: "processing",
    description: "Quarterly performance snapshot for core SaaS product lines.",
    wordCount: 8200,
    estimatedDurationLabel: "28 min",
    content:
      "Revenue grew 14% quarter-over-quarter, driven by enterprise renewals and upsell momentum. This briefing covers pipeline health, macro signals, and strategic bets required to sustain double-digit expansion.",
    createdAt: undefined,
    sourceKind: "demo",
  },
]

const transformUploadToSourceOption = (upload: UploadedSource): SourceOption => {
  const estimatedDurationLabel = typeof upload.estimatedDurationMinutes === "number"
    ? `${upload.estimatedDurationMinutes} min`
    : undefined

  const typeLabel = upload.sourceType === "url"
    ? "Imported URL"
    : upload.mimeType?.toUpperCase() ?? "Uploaded File"

  return {
    id: upload.id,
    title: upload.title || upload.filename,
    typeLabel,
    status: upload.status,
    description: upload.description,
    wordCount: upload.wordCount,
    estimatedDurationLabel,
    content: upload.content ?? "",
    createdAt: upload.createdAt,
    sourceKind: upload.sourceType,
  }
}

const voiceLibrary = [
  {
    id: "21m00Tcm4TlvDq8ikWAM",
    name: "Alex",
    category: "Professional",
    description: "Clear, authoritative voice perfect for business content",
    accent: "American",
    gender: "Male",
    sample: "This is Alex speaking in a professional tone..."
  },
  {
    id: "AZnzlk1XvdvUeBnXmlld",
    name: "Sarah",
    category: "Conversational",
    description: "Warm, engaging voice ideal for storytelling",
    accent: "British",
    gender: "Female",
    sample: "Hi there! This is Sarah with a friendly approach..."
  },
  {
    id: "EXAVITQu4vr4xnSDxMaL",
    name: "Marcus",
    category: "Narrator",
    description: "Deep, cinematic voice for dramatic content",
    accent: "American",
    gender: "Male",
    sample: "In a world where technology shapes our future..."
  },
  {
    id: "TxGEqnHWrfWFTfGW9XjX",
    name: "Elena",
    category: "Educational",
    description: "Patient, clear voice perfect for learning content",
    accent: "Canadian",
    gender: "Female",
    sample: "Let's explore this concept step by step..."
  }
]

const formatOptions = [
  { id: "full", name: "Full Narration", description: "Complete read-through of your content", icon: "📖", features: ["Faithful to original", "Chapter breaks", "Natural pauses"] },
  { id: "summary", name: "AI Summary", description: "Highlights and key points", icon: "⚡", features: ["Key insights", "Condensed format", "Smart show notes"] },
  { id: "podcast", name: "Podcast Style", description: "Conversational format with co-hosts", icon: "🎙️", features: ["Dual hosts", "Natural dialogue", "Engaging format"] }
]

const personaPrompts = [
  "Professional and authoritative",
  "Friendly and conversational",
  "Educational and patient",
  "Dramatic and cinematic",
  "Casual and relatable"
]

const formatDuration = (seconds?: number) => {
  if (!seconds && seconds !== 0) return "—"
  const minutes = Math.floor(seconds / 60)
  const remaining = Math.round(seconds % 60)
  return `${minutes}:${remaining.toString().padStart(2, "0")}`
}

const formatSize = (bytes?: number) => {
  if (!bytes) return undefined
  const mb = bytes / (1024 * 1024)
  return `${mb.toFixed(2)} MB`
}

export default function GeneratePage() {
  const [sources, setSources] = useState<SourceOption[]>(fallbackSources)
  const [selectedSource, setSelectedSource] = useState<SourceOption>(fallbackSources[0])
  const [selectedFormat, setSelectedFormat] = useState("full")
  const [selectedVoice, setSelectedVoice] = useState(voiceLibrary[0])
  const [customPersona, setCustomPersona] = useState("")
  const [speed, setSpeed] = useState([1.0])
  const [includeChapters, setIncludeChapters] = useState(true)
  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [records, setRecords] = useState<GenerationRecord[]>([])
  const [isLoadingRecords, setIsLoadingRecords] = useState(false)
  const [isLoadingSources, setIsLoadingSources] = useState(false)
  const [sourcesError, setSourcesError] = useState<string | null>(null)
  const progressInterval = useRef<NodeJS.Timeout | null>(null)

  const loadSources = useCallback(async () => {
    try {
      setIsLoadingSources(true)
      setSourcesError(null)
      const response = await fetch("/api/uploads", { cache: "no-store" })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error ?? "Unable to load uploads")
      const uploads = (data.uploads ?? []) as UploadedSource[]

      if (uploads.length > 0) {
        const mapped = uploads.map(transformUploadToSourceOption)
        setSources(mapped)
        setSelectedSource((prev) => {
          if (prev) {
            const existing = mapped.find((item) => item.id === prev.id)
            if (existing) return existing
          }
          const ready = mapped.find((item) => item.status === "ready")
          return ready ?? mapped[0]
        })
      } else {
        setSources(fallbackSources)
        setSelectedSource((prev) => (prev?.sourceKind === "demo" ? prev : fallbackSources[0]))
      }
    } catch (err) {
      console.error(err)
      setSourcesError(err instanceof Error ? err.message : "Failed to load uploads")
      setSources(fallbackSources)
      setSelectedSource(fallbackSources[0])
    } finally {
      setIsLoadingSources(false)
    }
  }, [])

  const loadRecords = useCallback(async () => {
    try {
      setIsLoadingRecords(true)
      const response = await fetch("/api/audio", { cache: "no-store" })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error ?? "Unable to load audio history")
      setRecords(data.records ?? [])
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to load previous generations")
    } finally {
      setIsLoadingRecords(false)
    }
  }, [])

  useEffect(() => {
    loadSources()
    loadRecords()
  }, [loadRecords, loadSources])

  const handleGenerate = async () => {
    if (!selectedSource?.content) {
      setError("Selected source is missing content to synthesize")
      return
    }

    setError(null)
    setIsGenerating(true)
    setProgress(5)

    if (progressInterval.current) clearInterval(progressInterval.current)
    progressInterval.current = setInterval(() => {
      setProgress((prev) => (prev >= 95 ? 95 : prev + Math.random() * 8))
    }, 800)

    try {
      const response = await fetch("/api/audio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sourceId: selectedSource.id,
          title: selectedSource.title,
          description: selectedSource.description,
          text: selectedSource.content,
          format: selectedFormat,
          voiceId: selectedVoice.id,
          voiceName: selectedVoice.name,
          personaPrompt: customPersona || undefined,
          speed: speed[0],
        }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error ?? "Audio generation failed")

      if (data.record) {
        setRecords((prev) => [data.record as GenerationRecord, ...prev])
      } else {
        await loadRecords()
      }

      setProgress(100)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "An unexpected error occurred while generating audio")
      setProgress(0)
    } finally {
      if (progressInterval.current) {
        clearInterval(progressInterval.current)
        progressInterval.current = null
      }
      setIsGenerating(false)
    }
  }

  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button variant="outline" asChild>
        <Link href="/upload">Add Content</Link>
      </Button>
      <Button onClick={handleGenerate} disabled={isGenerating} className="group">
        {isGenerating ? "Generating..." : "Generate Audio"}
        {!isGenerating && <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>}
      </Button>
    </div>
  )

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-8">
      <PageHeader
        title="Generate Audio"
        description="Transform your content into cinematic audio experiences with AI voices and intelligent formatting."
        badge="Audio Creation"
        icon="🎤"
        actions={actions}
      />

      {(isGenerating || error) && (
        <Card className="mt-8 border-primary/40 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className={`h-2 w-2 rounded-full ${isGenerating ? "animate-pulse bg-primary" : "bg-destructive"}`} />
              {isGenerating ? "Generating Audio" : "Generation Error"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {isGenerating && <Progress value={progress} />}
            <p className="text-sm text-muted-foreground">
              {isGenerating
                ? `Processing "${selectedSource.title}" with ${selectedVoice.name} voice...`
                : error}
            </p>
            {!isGenerating && (
              <Button size="sm" variant="outline" onClick={() => setError(null)}>
                Dismiss
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr,400px]">
        {/* Main Configuration */}
        <div className="space-y-8">
          {/* Source Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Source Content</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {isLoadingSources && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Loading your latest uploads...
                </div>
              )}
              {sourcesError && (
                <p className="text-xs text-destructive">{sourcesError}</p>
              )}
              {sources.map((source) => (
                <div
                  key={source.id}
                  className={`cursor-pointer rounded-xl border p-4 transition-all ${
                    selectedSource.id === source.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-border/60"
                  }`}
                  onClick={() => setSelectedSource(source)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <h4 className="font-medium">{source.title}</h4>
                        <Badge variant="outline">{source.typeLabel}</Badge>
                        <Badge variant="secondary" className="text-xs capitalize">
                          {source.sourceKind}
                        </Badge>
                        <Badge
                          variant={source.status === "ready" ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {source.status}
                        </Badge>
                      </div>
                      {source.description && (
                        <p className="text-xs text-muted-foreground line-clamp-2">{source.description}</p>
                      )}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        {typeof source.wordCount === "number" && (
                          <span>{source.wordCount.toLocaleString()} words</span>
                        )}
                        {source.estimatedDurationLabel && <span>~{source.estimatedDurationLabel}</span>}
                        {source.createdAt && (
                          <span>
                            Added {new Date(source.createdAt).toLocaleDateString()} {new Date(source.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <div className="pt-4">
                <Button variant="outline" asChild className="w-full">
                  <Link href="/upload">Upload New Content</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Format Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Audio Format</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={selectedFormat} onValueChange={setSelectedFormat}>
                <TabsList className="grid w-full grid-cols-3">
                  {formatOptions.map((format) => (
                    <TabsTrigger key={format.id} value={format.id}>
                      <span className="mr-2">{format.icon}</span>
                      {format.name}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {formatOptions.map((format) => (
                  <TabsContent key={format.id} value={format.id} className="mt-6">
                    <div className="space-y-4">
                      <p className="text-muted-foreground">{format.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {format.features.map((feature) => (
                          <Badge key={feature} variant="secondary">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>

          {/* Voice Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Voice Selection</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {voiceLibrary.map((voice) => (
                  <div
                    key={voice.id}
                    className={`cursor-pointer rounded-xl border p-4 transition-all ${
                      selectedVoice.id === voice.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-border/60"
                    }`}
                    onClick={() => setSelectedVoice(voice)}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{voice.name}</h4>
                        <Badge variant="outline">{voice.category}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{voice.description}</p>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{voice.accent}</span>
                        <span>•</span>
                        <span>{voice.gender}</span>
                      </div>
                      <div className="rounded-lg bg-background/50 p-3">
                        <p className="text-xs italic text-muted-foreground">&ldquo;{voice.sample}&rdquo;</p>
                        <Button size="sm" variant="ghost" className="mt-2 h-6 text-xs">
                          ▶ Play Sample
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Persona Customization */}
          <Card>
            <CardHeader>
              <CardTitle>Persona & Style</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <label className="text-sm font-medium">Quick Personas</label>
                <div className="flex flex-wrap gap-2">
                  {personaPrompts.map((prompt) => (
                    <Button
                      key={prompt}
                      variant="outline"
                      size="sm"
                      onClick={() => setCustomPersona(prompt)}
                      className="h-8 text-xs"
                    >
                      {prompt}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-sm font-medium">Custom Persona Prompt</label>
                <Textarea
                  placeholder="Describe the tone, style, and personality you want the AI voice to embody..."
                  value={customPersona}
                  onChange={(e) => setCustomPersona(e.target.value)}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
          {/* Generation Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Audio Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <label className="text-sm font-medium">Playback Speed</label>
                <div className="px-3">
                  <Slider
                    value={speed}
                    onValueChange={setSpeed}
                    max={2}
                    min={0.5}
                    step={0.1}
                    className="w-full"
                  />
                  <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                    <span>0.5x</span>
                    <span className="font-medium">{speed[0]}x</span>
                    <span>2.0x</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <label className="text-sm font-medium">Chapter Breaks</label>
                  <p className="text-xs text-muted-foreground">
                    Add pauses between sections
                  </p>
                </div>
                <Switch
                  checked={includeChapters}
                  onCheckedChange={setIncludeChapters}
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium">Output Format</label>
                <Select defaultValue="mp3">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mp3">MP3 (Recommended)</SelectItem>
                    <SelectItem value="wav">WAV (High Quality)</SelectItem>
                    <SelectItem value="m4a">M4A (Apple)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Credit Usage */}
          <Card>
            <CardHeader>
              <CardTitle>Credit Usage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Estimated Cost</span>
                  <span className="font-medium">125 credits</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Your Balance</span>
                  <span>2,450 credits</span>
                </div>
                <Progress value={85} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  85% of monthly credits used
                </p>
              </div>
              <Button variant="outline" size="sm" asChild className="w-full">
                <Link href="/billing">Manage Credits</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Recent Generations */}
          <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle>Recent Generations</CardTitle>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={loadRecords} disabled={isLoadingRecords || isGenerating}>
                  Refresh
                </Button>
                <Button size="sm" variant="outline" asChild>
                  <Link href="/library">Open Library</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {isLoadingRecords && <p className="text-xs text-muted-foreground">Loading your latest audio...</p>}
              {!isLoadingRecords && records.length === 0 && (
                <p className="text-xs text-muted-foreground">Generate audio to populate your recent history.</p>
              )}
              <div className="space-y-3">
                {records.map((record) => {
                  const sizeLabel = typeof record.metadata?.sizeBytes === "number"
                    ? formatSize(record.metadata.sizeBytes as number)
                    : undefined

                  return (
                    <div key={record.id} className="rounded-lg border p-3">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">{record.title}</p>
                        <span className="text-xs text-muted-foreground">
                          {new Date(record.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                      {record.description && (
                        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{record.description}</p>
                      )}
                      <div className="mt-2 space-y-2">
                        <audio controls className="w-full">
                          <source src={record.audioDataUrl} type="audio/mpeg" />
                          Your browser does not support the audio element.
                        </audio>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                          <span>Provider: {record.provider}</span>
                          {record.voiceName && <span>Voice: {record.voiceName}</span>}
                          <span>Format: {record.format.toUpperCase()}</span>
                          {formatDuration(record.durationSeconds) !== "—" && (
                            <span>Length: {formatDuration(record.durationSeconds)}</span>
                          )}
                          {sizeLabel && <span>Size: {sizeLabel}</span>}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" className="h-6 px-2 text-xs" onClick={() => window.open(record.audioDataUrl, "_blank")?.focus()}>
                          ▶ Play in New Tab
                        </Button>
                        <Button size="sm" variant="ghost" className="h-6 px-2 text-xs" asChild>
                          <Link href={record.audioDataUrl} download={`${record.title}.mp3`}>
                            Download
                          </Link>
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

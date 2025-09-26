"use client"

import Link from "next/link"
import { useState } from "react"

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

const mockSources = [
  {
    id: "1",
    title: "The Future of AI in Healthcare",
    type: "PDF",
    wordCount: 12500,
    estimatedDuration: "45 min",
    status: "ready"
  },
  {
    id: "2", 
    title: "Market Analysis Q4 2024",
    type: "DOCX",
    wordCount: 8200,
    estimatedDuration: "28 min",
    status: "processing"
  }
]

const voiceLibrary = [
  {
    id: "alex-professional",
    name: "Alex",
    category: "Professional",
    description: "Clear, authoritative voice perfect for business content",
    accent: "American",
    gender: "Male",
    sample: "This is Alex speaking in a professional tone..."
  },
  {
    id: "sarah-conversational", 
    name: "Sarah",
    category: "Conversational",
    description: "Warm, engaging voice ideal for storytelling",
    accent: "British",
    gender: "Female",
    sample: "Hi there! This is Sarah with a friendly approach..."
  },
  {
    id: "marcus-narrator",
    name: "Marcus",
    category: "Narrator", 
    description: "Deep, cinematic voice for dramatic content",
    accent: "American",
    gender: "Male",
    sample: "In a world where technology shapes our future..."
  },
  {
    id: "elena-educational",
    name: "Elena",
    category: "Educational",
    description: "Patient, clear voice perfect for learning content",
    accent: "Canadian",
    gender: "Female", 
    sample: "Let's explore this concept step by step..."
  }
]

const formatOptions = [
  {
    id: "full",
    name: "Full Narration",
    description: "Complete read-through of your content with natural pacing",
    icon: "📖",
    features: ["Faithful to original", "Chapter breaks", "Natural pauses"]
  },
  {
    id: "summary",
    name: "AI Summary",
    description: "Intelligent highlights and key points extraction",
    icon: "⚡",
    features: ["Key insights", "Condensed format", "Smart show notes"]
  },
  {
    id: "podcast",
    name: "Podcast Style",
    description: "Conversational format with AI co-hosts",
    icon: "🎙️",
    features: ["Dual hosts", "Natural dialogue", "Engaging format"]
  }
]

const personaPrompts = [
  "Professional and authoritative",
  "Friendly and conversational", 
  "Educational and patient",
  "Dramatic and cinematic",
  "Casual and relatable"
]

export default function GeneratePage() {
  const [selectedSource, setSelectedSource] = useState(mockSources[0])
  const [selectedFormat, setSelectedFormat] = useState("full")
  const [selectedVoice, setSelectedVoice] = useState(voiceLibrary[0])
  const [customPersona, setCustomPersona] = useState("")
  const [speed, setSpeed] = useState([1.0])
  const [includeChapters, setIncludeChapters] = useState(true)
  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)

  const handleGenerate = () => {
    setIsGenerating(true)
    setProgress(0)
    
    // Simulate generation progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsGenerating(false)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 800)
  }

  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button variant="outline" asChild>
        <Link href="/upload">Add Content</Link>
      </Button>
      <Button 
        onClick={handleGenerate}
        disabled={isGenerating}
        className="group"
      >
        {isGenerating ? "Generating..." : "Generate Audio"}
        {!isGenerating && (
          <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
        )}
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

      {isGenerating && (
        <Card className="mt-8 border-primary/40 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              Generating Audio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={progress} className="mb-4" />
            <p className="text-sm text-muted-foreground">
              Processing "{selectedSource.title}" with {selectedVoice.name} voice...
            </p>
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
              {mockSources.map((source) => (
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
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h4 className="font-medium">{source.title}</h4>
                        <Badge variant="outline">{source.type}</Badge>
                        <Badge 
                          variant={source.status === "ready" ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {source.status}
                        </Badge>
                      </div>
                      <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{source.wordCount.toLocaleString()} words</span>
                        <span>~{source.estimatedDuration}</span>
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
                        <p className="text-xs italic text-muted-foreground">"{voice.sample}"</p>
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
            <CardHeader>
              <CardTitle>Recent Generations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-3">
                <div className="rounded-lg border p-3">
                  <p className="text-sm font-medium">Market Report Q3</p>
                  <p className="text-xs text-muted-foreground">2 hours ago • 24 min</p>
                  <div className="mt-2 flex gap-2">
                    <Button size="sm" variant="ghost" className="h-6 px-2 text-xs">
                      ▶ Play
                    </Button>
                    <Button size="sm" variant="ghost" className="h-6 px-2 text-xs">
                      Download
                    </Button>
                  </div>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="text-sm font-medium">Tech Analysis</p>
                  <p className="text-xs text-muted-foreground">1 day ago • 18 min</p>
                  <div className="mt-2 flex gap-2">
                    <Button size="sm" variant="ghost" className="h-6 px-2 text-xs">
                      ▶ Play
                    </Button>
                    <Button size="sm" variant="ghost" className="h-6 px-2 text-xs">
                      Download
                    </Button>
                  </div>
                </div>
              </div>
              <Button variant="outline" size="sm" asChild className="w-full">
                <Link href="/library">View All</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

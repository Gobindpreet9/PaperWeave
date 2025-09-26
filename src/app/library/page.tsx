"use client"

import Link from "next/link"
import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHeader } from "@/components/shared/page-header"

const mockLibrary = [
  {
    id: "1",
    title: "The Future of AI in Healthcare",
    description: "Comprehensive analysis of AI applications in medical diagnostics and treatment",
    duration: "45:32",
    size: "42.1 MB",
    format: "MP3",
    voice: "Alex (Professional)",
    createdAt: "2024-01-15",
    plays: 127,
    status: "completed",
    tags: ["Healthcare", "AI", "Technology"],
    thumbnail: "🏥"
  },
  {
    id: "2",
    title: "Market Analysis Q4 2024",
    description: "Quarterly financial report and market trends overview",
    duration: "28:14", 
    size: "26.8 MB",
    format: "MP3",
    voice: "Sarah (Conversational)",
    createdAt: "2024-01-12",
    plays: 89,
    status: "completed",
    tags: ["Finance", "Markets", "Analysis"],
    thumbnail: "📈"
  },
  {
    id: "3",
    title: "Climate Change Solutions",
    description: "Research paper on renewable energy and sustainability practices",
    duration: "52:18",
    size: "48.7 MB", 
    format: "MP3",
    voice: "Marcus (Narrator)",
    createdAt: "2024-01-10",
    plays: 203,
    status: "completed",
    tags: ["Environment", "Climate", "Research"],
    thumbnail: "🌍"
  },
  {
    id: "4",
    title: "Product Strategy Deep Dive",
    description: "Internal presentation on product roadmap and user feedback",
    duration: "36:45",
    size: "34.2 MB",
    format: "MP3", 
    voice: "Elena (Educational)",
    createdAt: "2024-01-08",
    plays: 156,
    status: "completed",
    tags: ["Product", "Strategy", "Business"],
    thumbnail: "🚀"
  },
  {
    id: "5",
    title: "Machine Learning Fundamentals",
    description: "Educational content covering ML algorithms and applications",
    duration: "1:12:30",
    size: "67.3 MB",
    format: "MP3",
    voice: "Alex (Professional)", 
    createdAt: "2024-01-05",
    plays: 445,
    status: "completed",
    tags: ["Education", "ML", "Programming"],
    thumbnail: "🤖"
  }
]

const playlists = [
  {
    id: "1",
    name: "Tech Research",
    description: "Latest technology and AI research papers",
    itemCount: 12,
    duration: "8h 24m",
    thumbnail: "💻"
  },
  {
    id: "2", 
    name: "Business Reports",
    description: "Quarterly reports and market analysis",
    itemCount: 8,
    duration: "4h 16m", 
    thumbnail: "📊"
  },
  {
    id: "3",
    name: "Learning Materials",
    description: "Educational content and tutorials",
    itemCount: 15,
    duration: "12h 45m",
    thumbnail: "📚"
  }
]

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("recent")
  const [filterBy, setFilterBy] = useState("all")
  const [viewMode, setViewMode] = useState("grid")

  const filteredLibrary = mockLibrary.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    if (filterBy === "all") return matchesSearch
    return matchesSearch && item.tags.some(tag => tag.toLowerCase() === filterBy.toLowerCase())
  })

  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button variant="outline" asChild>
        <Link href="/upload">Add Content</Link>
      </Button>
      <Button asChild className="group">
        <Link href="/generate">
          Generate Audio
          <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </Button>
    </div>
  )

  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-12 sm:px-8">
      <PageHeader
        title="Audio Library"
        description="Manage your generated audio content, organize playlists, and track listening analytics."
        badge="Content Hub"
        icon="🎧"
        actions={actions}
      />

      <div className="mt-12 space-y-8">
        {/* Search and Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-1 items-center gap-4">
                <Input
                  placeholder="Search by title, description, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="max-w-md"
                />
                <Select value={filterBy} onValueChange={setFilterBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by tag" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Tags</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                    <SelectItem value="business">Business</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-3">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Most Recent</SelectItem>
                    <SelectItem value="popular">Most Played</SelectItem>
                    <SelectItem value="duration">Duration</SelectItem>
                    <SelectItem value="alphabetical">A-Z</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex rounded-lg border">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-r-none"
                  >
                    Grid
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="rounded-l-none"
                  >
                    List
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="library" className="space-y-6">
          <TabsList>
            <TabsTrigger value="library">Audio Library ({filteredLibrary.length})</TabsTrigger>
            <TabsTrigger value="playlists">Playlists ({playlists.length})</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="library" className="space-y-6">
            {viewMode === "grid" ? (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredLibrary.map((item) => (
                  <Card key={item.id} className="group transition-all hover:shadow-lg">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">{item.thumbnail}</div>
                          <div className="flex-1">
                            <CardTitle className="line-clamp-2 text-base leading-tight">
                              {item.title}
                            </CardTitle>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {item.voice} • {item.duration}
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="line-clamp-2 text-sm text-muted-foreground">
                        {item.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-1">
                        {item.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{item.plays} plays</span>
                        <span>{item.size}</span>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          ▶ Play
                        </Button>
                        <Button size="sm" variant="outline">
                          ⬇
                        </Button>
                        <Button size="sm" variant="outline">
                          ⋯
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredLibrary.map((item) => (
                  <Card key={item.id} className="transition-all hover:shadow-md">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="text-xl">{item.thumbnail}</div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="font-medium">{item.title}</h3>
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-muted-foreground">{item.duration}</span>
                              <Button size="sm">▶ Play</Button>
                              <Button size="sm" variant="outline">⬇</Button>
                            </div>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                            {item.description}
                          </p>
                          <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                            <span>{item.voice}</span>
                            <span>{item.plays} plays</span>
                            <span>{item.size}</span>
                            <div className="flex gap-1">
                              {item.tags.slice(0, 2).map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="playlists" className="space-y-6">
            <div className="flex justify-between">
              <h3 className="text-lg font-medium">Your Playlists</h3>
              <Button size="sm">Create Playlist</Button>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {playlists.map((playlist) => (
                <Card key={playlist.id} className="transition-all hover:shadow-lg">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{playlist.thumbnail}</div>
                      <div>
                        <CardTitle className="text-base">{playlist.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {playlist.itemCount} items • {playlist.duration}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-sm text-muted-foreground">
                      {playlist.description}
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        ▶ Play All
                      </Button>
                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Audio Files
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">127</div>
                  <p className="text-xs text-muted-foreground">+12 this month</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Listening Time
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">45.2h</div>
                  <p className="text-xs text-muted-foreground">+8.3h this month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Most Popular Voice
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">Alex</div>
                  <p className="text-xs text-muted-foreground">Professional</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Storage Used
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">2.3 GB</div>
                  <p className="text-xs text-muted-foreground">of 10 GB limit</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Top Performing Content</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockLibrary
                    .sort((a, b) => b.plays - a.plays)
                    .slice(0, 5)
                    .map((item, index) => (
                      <div key={item.id} className="flex items-center gap-4">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{item.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.plays} plays • {item.duration}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{item.plays}</p>
                          <p className="text-xs text-muted-foreground">plays</p>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

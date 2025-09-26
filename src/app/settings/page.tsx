"use client"

import Link from "next/link"
import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { PageHeader } from "@/components/shared/page-header"

export default function SettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [autoGenerate, setAutoGenerate] = useState(false)
  const [defaultVoice, setDefaultVoice] = useState("alex-professional")
  const [defaultFormat, setDefaultFormat] = useState("full")
  const [rssFeedEnabled, setRssFeedEnabled] = useState(true)
  const [customPrompt, setCustomPrompt] = useState("")

  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button variant="outline">Reset to Defaults</Button>
      <Button className="group">
        Save Changes
        <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
      </Button>
    </div>
  )

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-8">
      <PageHeader
        title="Settings"
        description="Customize your PodPoiesis experience with voice preferences, automation rules, and account settings."
        badge="Configuration"
        icon="⚙️"
        actions={actions}
      />

      <div className="mt-12">
        <Tabs defaultValue="general" className="space-y-8">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="voices">Voices</TabsTrigger>
            <TabsTrigger value="automation">Automation</TabsTrigger>
            <TabsTrigger value="rss">RSS Feeds</TabsTrigger>
            <TabsTrigger value="account">Account</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>User Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="display-name">Display Name</Label>
                    <Input id="display-name" defaultValue="Alex Thompson" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" defaultValue="alex@example.com" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select defaultValue="america/new_york">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="america/new_york">Eastern Time (ET)</SelectItem>
                        <SelectItem value="america/chicago">Central Time (CT)</SelectItem>
                        <SelectItem value="america/denver">Mountain Time (MT)</SelectItem>
                        <SelectItem value="america/los_angeles">Pacific Time (PT)</SelectItem>
                        <SelectItem value="europe/london">London (GMT)</SelectItem>
                        <SelectItem value="europe/paris">Paris (CET)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="language">Language</Label>
                    <Select defaultValue="en">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Spanish</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                        <SelectItem value="de">German</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Notifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive updates about generation progress and new features
                      </p>
                    </div>
                    <Switch
                      checked={emailNotifications}
                      onCheckedChange={setEmailNotifications}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Generation Complete</Label>
                      <p className="text-sm text-muted-foreground">
                        Notify when audio generation finishes
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Weekly Digest</Label>
                      <p className="text-sm text-muted-foreground">
                        Summary of your audio library activity
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Product Updates</Label>
                      <p className="text-sm text-muted-foreground">
                        New features and improvements
                      </p>
                    </div>
                    <Switch />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="voices" className="space-y-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Default Voice Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Preferred Voice</Label>
                    <Select value={defaultVoice} onValueChange={setDefaultVoice}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="alex-professional">Alex (Professional)</SelectItem>
                        <SelectItem value="sarah-conversational">Sarah (Conversational)</SelectItem>
                        <SelectItem value="marcus-narrator">Marcus (Narrator)</SelectItem>
                        <SelectItem value="elena-educational">Elena (Educational)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Default Format</Label>
                    <Select value={defaultFormat} onValueChange={setDefaultFormat}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full">Full Narration</SelectItem>
                        <SelectItem value="summary">AI Summary</SelectItem>
                        <SelectItem value="podcast">Podcast Style</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Default Speed</Label>
                    <Select defaultValue="1.0">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0.5">0.5x (Slow)</SelectItem>
                        <SelectItem value="0.75">0.75x</SelectItem>
                        <SelectItem value="1.0">1.0x (Normal)</SelectItem>
                        <SelectItem value="1.25">1.25x</SelectItem>
                        <SelectItem value="1.5">1.5x (Fast)</SelectItem>
                        <SelectItem value="2.0">2.0x (Very Fast)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="custom-prompt">Default Persona Prompt</Label>
                    <Textarea
                      id="custom-prompt"
                      placeholder="Enter your default persona instructions..."
                      value={customPrompt}
                      onChange={(e) => setCustomPrompt(e.target.value)}
                      rows={4}
                    />
                    <p className="text-xs text-muted-foreground">
                      This will be used as the default persona for new generations unless overridden.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Voice Library</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    {[
                      { name: "Alex", category: "Professional", enabled: true },
                      { name: "Sarah", category: "Conversational", enabled: true },
                      { name: "Marcus", category: "Narrator", enabled: false },
                      { name: "Elena", category: "Educational", enabled: true },
                    ].map((voice) => (
                      <div key={voice.name} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{voice.name}</p>
                          <p className="text-sm text-muted-foreground">{voice.category}</p>
                        </div>
                        <Switch defaultChecked={voice.enabled} />
                      </div>
                    ))}
                  </div>
                  <Separator />
                  <Button variant="outline" className="w-full">
                    Browse Voice Library
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="automation" className="space-y-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Auto-Generation Rules</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Auto-generate on Upload</Label>
                      <p className="text-sm text-muted-foreground">
                        Automatically start generation when new content is uploaded
                      </p>
                    </div>
                    <Switch
                      checked={autoGenerate}
                      onCheckedChange={setAutoGenerate}
                    />
                  </div>

                  {autoGenerate && (
                    <div className="space-y-4 rounded-lg border p-4">
                      <div className="space-y-2">
                        <Label>Auto-generation Voice</Label>
                        <Select defaultValue="alex-professional">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="alex-professional">Alex (Professional)</SelectItem>
                            <SelectItem value="sarah-conversational">Sarah (Conversational)</SelectItem>
                            <SelectItem value="marcus-narrator">Marcus (Narrator)</SelectItem>
                            <SelectItem value="elena-educational">Elena (Educational)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Auto-generation Format</Label>
                        <Select defaultValue="full">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="full">Full Narration</SelectItem>
                            <SelectItem value="summary">AI Summary</SelectItem>
                            <SelectItem value="podcast">Podcast Style</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Smart Chapter Detection</Label>
                      <p className="text-sm text-muted-foreground">
                        Automatically detect and create chapter breaks
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Auto-add to Playlists</Label>
                      <p className="text-sm text-muted-foreground">
                        Organize new audio by topic or source
                      </p>
                    </div>
                    <Switch />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Content Processing</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Processing Priority</Label>
                    <Select defaultValue="normal">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low (Cheaper)</SelectItem>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="high">High (Faster)</SelectItem>
                        <SelectItem value="priority">Priority (Fastest)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Quality Level</Label>
                    <Select defaultValue="high">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">Standard (Faster)</SelectItem>
                        <SelectItem value="high">High Quality</SelectItem>
                        <SelectItem value="premium">Premium (Slower)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>File Retention</Label>
                    <Select defaultValue="forever">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30days">30 Days</SelectItem>
                        <SelectItem value="90days">90 Days</SelectItem>
                        <SelectItem value="1year">1 Year</SelectItem>
                        <SelectItem value="forever">Forever</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <Label>Storage Location</Label>
                    <Select defaultValue="cloud">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cloud">Cloud Storage</SelectItem>
                        <SelectItem value="cdn">Global CDN</SelectItem>
                        <SelectItem value="region">Regional Storage</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="rss" className="space-y-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>RSS Feed Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Enable RSS Feed</Label>
                      <p className="text-sm text-muted-foreground">
                        Generate a private RSS feed for podcast apps
                      </p>
                    </div>
                    <Switch
                      checked={rssFeedEnabled}
                      onCheckedChange={setRssFeedEnabled}
                    />
                  </div>

                  {rssFeedEnabled && (
                    <div className="space-y-4 rounded-lg border p-4">
                      <div className="space-y-2">
                        <Label htmlFor="feed-title">Feed Title</Label>
                        <Input id="feed-title" defaultValue="My PodPoiesis Feed" />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="feed-description">Feed Description</Label>
                        <Textarea
                          id="feed-description"
                          defaultValue="Personal audio content generated with PodPoiesis"
                          rows={3}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="feed-author">Author Name</Label>
                        <Input id="feed-author" defaultValue="Alex Thompson" />
                      </div>

                      <div className="space-y-2">
                        <Label>Feed Category</Label>
                        <Select defaultValue="education">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="arts">Arts</SelectItem>
                            <SelectItem value="business">Business</SelectItem>
                            <SelectItem value="education">Education</SelectItem>
                            <SelectItem value="news">News & Politics</SelectItem>
                            <SelectItem value="science">Science</SelectItem>
                            <SelectItem value="technology">Technology</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Auto-publish New Episodes</Label>
                      <p className="text-sm text-muted-foreground">
                        Automatically add new audio to RSS feed
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Include Show Notes</Label>
                      <p className="text-sm text-muted-foreground">
                        Add AI-generated show notes to episodes
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Feed Access</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {rssFeedEnabled && (
                    <>
                      <div className="space-y-2">
                        <Label>Your Private RSS URL</Label>
                        <div className="flex gap-2">
                          <Input
                            value="https://feeds.podpoiesis.com/u/abc123xyz/feed.xml"
                            readOnly
                            className="font-mono text-sm"
                          />
                          <Button variant="outline" size="sm">
                            Copy
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Use this URL in any podcast app to subscribe to your personal feed.
                        </p>
                      </div>

                      <Separator />

                      <div className="space-y-4">
                        <Label>Quick Add to Apps</Label>
                        <div className="grid grid-cols-2 gap-3">
                          <Button variant="outline" size="sm" className="justify-start">
                            📱 Apple Podcasts
                          </Button>
                          <Button variant="outline" size="sm" className="justify-start">
                            🎧 Spotify
                          </Button>
                          <Button variant="outline" size="sm" className="justify-start">
                            🎙️ Overcast
                          </Button>
                          <Button variant="outline" size="sm" className="justify-start">
                            📻 Pocket Casts
                          </Button>
                        </div>
                      </div>

                      <Separator />

                      <div className="space-y-2">
                        <Label>Feed Statistics</Label>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Total Episodes</p>
                            <p className="text-xl font-semibold">127</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Subscribers</p>
                            <p className="text-xl font-semibold">3</p>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {!rssFeedEnabled && (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">
                        Enable RSS feed to access distribution features
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="account" className="space-y-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Account Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Account Type</Label>
                    <div className="flex items-center gap-2">
                      <Badge>Pro Plan</Badge>
                      <span className="text-sm text-muted-foreground">Active since Jan 2024</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Usage This Month</Label>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Credits Used</span>
                        <span>2,125 / 2,500</span>
                      </div>
                      <div className="h-2 rounded-full bg-secondary">
                        <div className="h-2 rounded-full bg-primary w-[85%]" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Storage Used</Label>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Audio Files</span>
                        <span>2.3 GB / 10 GB</span>
                      </div>
                      <div className="h-2 rounded-full bg-secondary">
                        <div className="h-2 rounded-full bg-primary w-[23%]" />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex gap-3">
                    <Button variant="outline" asChild className="flex-1">
                      <Link href="/billing">View Billing</Link>
                    </Button>
                    <Button variant="outline" asChild className="flex-1">
                      <Link href="/pricing">Upgrade Plan</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Security & Privacy</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Password</Label>
                    <Button variant="outline" className="w-full justify-start">
                      Change Password
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <Label>Two-Factor Authentication</Label>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Not enabled</span>
                      <Button variant="outline" size="sm">
                        Enable 2FA
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>API Access</Label>
                    <Button variant="outline" className="w-full justify-start">
                      Manage API Keys
                    </Button>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <Label>Data Export</Label>
                    <Button variant="outline" className="w-full justify-start">
                      Download My Data
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-destructive">Danger Zone</Label>
                    <Button variant="destructive" className="w-full">
                      Delete Account
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

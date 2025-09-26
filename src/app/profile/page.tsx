"use client"

import Link from "next/link"
import { useState } from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { PageHeader } from "@/components/shared/page-header"

export default function ProfilePage() {
  const [profileData, setProfileData] = useState({
    firstName: "Alex",
    lastName: "Thompson",
    email: "alex@example.com",
    bio: "Content creator and podcast enthusiast. I transform research papers and articles into engaging audio content for busy professionals.",
    website: "https://alexthompson.com",
    twitter: "@alexthompson",
    linkedin: "alexthompson",
    timezone: "America/New_York",
    language: "en",
  })

  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false)
      setIsEditing(false)
    }, 1500)
  }

  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row">
      {isEditing ? (
        <>
          <Button variant="outline" onClick={() => setIsEditing(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={isSaving} className="group">
            {isSaving ? "Saving..." : "Save Changes"}
            {!isSaving && (
              <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
            )}
          </Button>
        </>
      ) : (
        <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
      )}
    </div>
  )

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-8">
      <PageHeader
        title="Profile"
        description="Manage your personal information, creator identity, and public presence."
        badge="Account"
        icon="👤"
        actions={actions}
      />

      <div className="mt-12 space-y-8">
        {/* Profile Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-start gap-6">
              <div className="relative">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="/placeholder-avatar.jpg" alt="Profile picture" />
                  <AvatarFallback className="text-2xl">
                    {profileData.firstName[0]}{profileData.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                {isEditing && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0"
                  >
                    📷
                  </Button>
                )}
              </div>

              <div className="flex-1 space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    {isEditing ? (
                      <Input
                        id="firstName"
                        value={profileData.firstName}
                        onChange={(e) =>
                          setProfileData((prev) => ({ ...prev, firstName: e.target.value }))
                        }
                      />
                    ) : (
                      <p className="text-sm">{profileData.firstName}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    {isEditing ? (
                      <Input
                        id="lastName"
                        value={profileData.lastName}
                        onChange={(e) =>
                          setProfileData((prev) => ({ ...prev, lastName: e.target.value }))
                        }
                      />
                    ) : (
                      <p className="text-sm">{profileData.lastName}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  {isEditing ? (
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) =>
                        setProfileData((prev) => ({ ...prev, email: e.target.value }))
                      }
                    />
                  ) : (
                    <p className="text-sm">{profileData.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  {isEditing ? (
                    <Textarea
                      id="bio"
                      rows={3}
                      value={profileData.bio}
                      onChange={(e) =>
                        setProfileData((prev) => ({ ...prev, bio: e.target.value }))
                      }
                    />
                  ) : (
                    <p className="text-sm text-muted-foreground">{profileData.bio}</p>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Social Links */}
          <Card>
            <CardHeader>
              <CardTitle>Social Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                {isEditing ? (
                  <Input
                    id="website"
                    type="url"
                    placeholder="https://yourwebsite.com"
                    value={profileData.website}
                    onChange={(e) =>
                      setProfileData((prev) => ({ ...prev, website: e.target.value }))
                    }
                  />
                ) : (
                  <p className="text-sm">
                    {profileData.website ? (
                      <Link
                        href={profileData.website}
                        className="text-primary hover:underline"
                        target="_blank"
                      >
                        {profileData.website}
                      </Link>
                    ) : (
                      <span className="text-muted-foreground">Not set</span>
                    )}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="twitter">Twitter</Label>
                {isEditing ? (
                  <Input
                    id="twitter"
                    placeholder="@username"
                    value={profileData.twitter}
                    onChange={(e) =>
                      setProfileData((prev) => ({ ...prev, twitter: e.target.value }))
                    }
                  />
                ) : (
                  <p className="text-sm">
                    {profileData.twitter ? (
                      <Link
                        href={`https://twitter.com/${profileData.twitter.replace("@", "")}`}
                        className="text-primary hover:underline"
                        target="_blank"
                      >
                        {profileData.twitter}
                      </Link>
                    ) : (
                      <span className="text-muted-foreground">Not set</span>
                    )}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="linkedin">LinkedIn</Label>
                {isEditing ? (
                  <Input
                    id="linkedin"
                    placeholder="username"
                    value={profileData.linkedin}
                    onChange={(e) =>
                      setProfileData((prev) => ({ ...prev, linkedin: e.target.value }))
                    }
                  />
                ) : (
                  <p className="text-sm">
                    {profileData.linkedin ? (
                      <Link
                        href={`https://linkedin.com/in/${profileData.linkedin}`}
                        className="text-primary hover:underline"
                        target="_blank"
                      >
                        linkedin.com/in/{profileData.linkedin}
                      </Link>
                    ) : (
                      <span className="text-muted-foreground">Not set</span>
                    )}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="timezone">Timezone</Label>
                {isEditing ? (
                  <Select
                    value={profileData.timezone}
                    onValueChange={(value) =>
                      setProfileData((prev) => ({ ...prev, timezone: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                      <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                      <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                      <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                      <SelectItem value="Europe/London">London (GMT)</SelectItem>
                      <SelectItem value="Europe/Paris">Paris (CET)</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <p className="text-sm">Eastern Time (ET)</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="language">Language</Label>
                {isEditing ? (
                  <Select
                    value={profileData.language}
                    onValueChange={(value) =>
                      setProfileData((prev) => ({ ...prev, language: value }))
                    }
                  >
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
                ) : (
                  <p className="text-sm">English</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Account Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Account Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">127</div>
                <p className="text-sm text-muted-foreground">Audio Files Created</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">45.2h</div>
                <p className="text-sm text-muted-foreground">Total Audio Duration</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">2,450</div>
                <p className="text-sm text-muted-foreground">Credits Used</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">3</div>
                <p className="text-sm text-muted-foreground">RSS Subscribers</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Management */}
        <Card>
          <CardHeader>
            <CardTitle>Account Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Current Plan</h4>
                <p className="text-sm text-muted-foreground">Pro Plan - Active since Jan 2024</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge>Pro Plan</Badge>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/billing">Manage Billing</Link>
                </Button>
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Account Security</h4>
                <p className="text-sm text-muted-foreground">Manage password and two-factor authentication</p>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/settings">Security Settings</Link>
              </Button>
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Data Export</h4>
                <p className="text-sm text-muted-foreground">Download your data and content</p>
              </div>
              <Button variant="outline" size="sm">
                Download Data
              </Button>
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-destructive">Delete Account</h4>
                <p className="text-sm text-muted-foreground">Permanently delete your account and all data</p>
              </div>
              <Button variant="destructive" size="sm">
                Delete Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

import { NextRequest, NextResponse } from "next/server"

import { listUploads, recordUpload } from "@/server/uploads/store"
import type { UploadedSource } from "@/types/uploads"

interface UploadPayload {
  filename: string
  title: string
  description?: string
  content: string
  mimeType?: string
  sizeBytes: number
  wordCount?: number
  estimatedDurationMinutes?: number
  status?: UploadedSource["status"]
  sourceType?: UploadedSource["sourceType"]
  metadata?: Record<string, unknown>
}

export async function GET() {
  return NextResponse.json({ uploads: listUploads() }, { status: 200 })
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<UploadPayload>

    if (!body || !body.filename || !body.title) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const content = typeof body.content === "string" && body.content.trim().length > 0
      ? body.content
      : `Placeholder content for ${body.title}.`

    const upload = recordUpload({
      filename: body.filename,
      title: body.title,
      description: body.description,
      content,
      mimeType: body.mimeType,
      sizeBytes: body.sizeBytes ?? 0,
      wordCount: body.wordCount,
      estimatedDurationMinutes: body.estimatedDurationMinutes,
      status: body.status ?? "ready",
      sourceType: body.sourceType ?? "file",
      metadata: body.metadata,
    })

    return NextResponse.json({ upload }, { status: 201 })
  } catch (error) {
    console.error("Upload persistence failed", error)
    const message = error instanceof Error ? error.message : "Unexpected error"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

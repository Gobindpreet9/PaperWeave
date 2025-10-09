import { Buffer } from "node:buffer"

import { NextRequest, NextResponse } from "next/server"

import { generateAudio } from "@/server/audio/dispatcher"
import { listGenerations, recordGeneration } from "@/server/audio/store"
import type { ProviderContext } from "@/server/audio/types"

interface GeneratePayload {
  sourceId: string
  title: string
  text: string
  format: "full" | "summary" | "podcast"
  voiceId?: string
  voiceName?: string
  personaPrompt?: string
  speed?: number
  description?: string
  tier?: "standard" | "pro" | "custom"
  providerOverride?: string
  customBaseUrl?: string
}

function resolveProviderContext(payload: GeneratePayload): ProviderContext {
  const envCredentials: Record<string, string> = {}
  if (process.env.ELEVENLABS_API_KEY) {
    envCredentials.ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY
  }
  if (process.env.DIA_API_BASE_URL) {
    envCredentials.DIA_API_BASE_URL = process.env.DIA_API_BASE_URL
  }
  if (process.env.DIA_API_KEY) {
    envCredentials.DIA_API_KEY = process.env.DIA_API_KEY
  }
  if (process.env.AUTH_HEADER_VALUE) {
    envCredentials.AUTH_HEADER_VALUE = process.env.AUTH_HEADER_VALUE
  }
  if (process.env.AUTH_BEARER_TOKEN) {
    envCredentials.AUTH_BEARER_TOKEN = process.env.AUTH_BEARER_TOKEN
  }

  const tier = payload.tier ?? (envCredentials.ELEVENLABS_API_KEY ? "pro" : "standard")

  const context: ProviderContext = {
    tier,
    providerOverride: payload.providerOverride,
    credentials: envCredentials,
  }

  if (tier === "custom" && payload.customBaseUrl) {
    context.userConfig = { baseUrl: payload.customBaseUrl }
  }

  return context
}

function toDataUrl(buffer: ArrayBuffer | Buffer, contentType = "audio/mpeg") {
  const nodeBuffer = Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer)
  const base64 = nodeBuffer.toString("base64")
  return {
    dataUrl: `data:${contentType};base64,${base64}`,
    sizeBytes: nodeBuffer.byteLength,
  }
}

export async function GET() {
  return NextResponse.json({ records: listGenerations() }, { status: 200 })
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as GeneratePayload

    if (!body?.text || !body.title || !body.sourceId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const context = resolveProviderContext(body)

    const result = await generateAudio(
      {
        userId: "demo-user",
        sourceId: body.sourceId,
        text: body.text,
        format: body.format,
        voiceId: body.voiceId,
        personaPrompt: body.personaPrompt,
        speed: body.speed,
        metadata: {
          description: body.description,
        },
      },
      context,
    )

    let audioDataUrl = result.audioUrl ?? null
    let sizeBytes: number | undefined
    if (!audioDataUrl && result.audioBuffer) {
      const converted = toDataUrl(result.audioBuffer, result.contentType)
      audioDataUrl = converted.dataUrl
      sizeBytes = converted.sizeBytes
    }

    if (!audioDataUrl) {
      return NextResponse.json({ error: "Provider did not return audio" }, { status: 502 })
    }

    const record = recordGeneration({
      title: body.title,
      description: body.description,
      format: body.format,
      provider: result.provider,
      voiceName: body.voiceName ?? body.voiceId,
      durationSeconds: result.durationSeconds,
      audioDataUrl,
      metadata: {
        sourceId: body.sourceId,
        personaPrompt: body.personaPrompt,
        speed: body.speed,
        providerCost: result.providerCost,
        sizeBytes,
      },
    })

    return NextResponse.json({ record }, { status: 201 })
  } catch (error) {
    console.error("Audio generation failed", error)
    const message = error instanceof Error ? error.message : "Unexpected error"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

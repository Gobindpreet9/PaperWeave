import { ProviderContext, SynthesisRequest, SynthesisResult, TtsEngine, TtsFeature } from "../types"

const ELEVENLABS_MODEL = "eleven_turbo_v2"

function resolveApiKey(credentials: Record<string, string>): string | undefined {
  return (
    credentials.ELEVENLABS_API_KEY ??
    credentials.elevenlabsApiKey ??
    process.env.ELEVENLABS_API_KEY ??
    process.env.NEXT_PUBLIC_ELEVENLABS_API_KEY
  )
}

function buildBody(request: SynthesisRequest) {
  const voiceSettings = {
    stability: 0.5,
    similarity_boost: 0.75,
    style: request.metadata?.style ?? undefined,
    use_speaker_boost: true,
  }

  return {
    model_id: ELEVENLABS_MODEL,
    text: request.text,
    voice_settings: voiceSettings,
    generation_config: {
      optimize_streaming_latency: 0,
      continue_last_generation: false,
    },
    narration_style: request.personaPrompt,
  }
}

async function callElevenLabs(apiKey: string, request: SynthesisRequest): Promise<SynthesisResult> {
  if (!request.voiceId) {
    throw new Error("ElevenLabs requires a voiceId on the synthesis request")
  }

  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${request.voiceId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "xi-api-key": apiKey,
    },
    body: JSON.stringify(buildBody(request)),
  })

  if (!response.ok) {
    const payload = await response.text()
    throw new Error(`ElevenLabs request failed (${response.status}): ${payload}`)
  }

  const buffer = await response.arrayBuffer()
  return {
    provider: "elevenlabs",
    audioBuffer: buffer,
    contentType: response.headers.get("content-type") ?? "audio/mpeg",
    metadata: {
      requestId: response.headers.get("x-request-id") ?? undefined,
    },
  }
}

export function elevenLabsEngine(credentials: Record<string, string>): TtsEngine {
  const supportedFeatures: Set<TtsFeature> = new Set(["persona", "multiSpeaker", "customVoice"])

  return {
    name: "elevenlabs",
    supportedFeatures,
    async synthesize(request: SynthesisRequest): Promise<SynthesisResult> {
      const apiKey = resolveApiKey(credentials)
      if (!apiKey) {
        throw new Error("Missing ELEVENLABS_API_KEY credential")
      }

      return callElevenLabs(apiKey, request)
    },
    async estimateCost(request: SynthesisRequest): Promise<number | undefined> {
      // Placeholder: pricing varies by voice/model. Use metadata hooks once accounting service exists.
      const secondsEstimate = request.metadata?.estimatedDurationSeconds as number | undefined
      if (!secondsEstimate) return undefined
      const pricePerSecondUsd = 0.00033 // Example cost, adjust with real plan rate
      return secondsEstimate * pricePerSecondUsd
    },
  }
}

export type ElevenLabsEngine = ReturnType<typeof elevenLabsEngine>

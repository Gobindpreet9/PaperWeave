import { SynthesisRequest, SynthesisResult, TtsEngine, TtsFeature } from "../types"

const DIA_DEFAULT_MODEL = "dia-1.6b"

function resolveBaseUrl(credentials: Record<string, string>): string | undefined {
  return credentials.DIA_API_BASE_URL ?? credentials.diaApiBaseUrl ?? process.env.DIA_API_BASE_URL
}

function resolveApiKey(credentials: Record<string, string>): string | undefined {
  return credentials.DIA_API_KEY ?? credentials.diaApiKey ?? process.env.DIA_API_KEY
}

function buildBody(request: SynthesisRequest) {
  return {
    text: request.text,
    model: request.metadata?.model ?? DIA_DEFAULT_MODEL,
    voice: request.voiceId ?? request.metadata?.voice ?? "default",
    persona: request.personaPrompt,
    speed: request.speed ?? 1,
    metadata: request.metadata,
  }
}

export function diaEngine(credentials: Record<string, string>): TtsEngine {
  const baseUrl = resolveBaseUrl(credentials)
  if (!baseUrl) {
    throw new Error("Missing DIA_API_BASE_URL credential for Dia engine")
  }

  const apiKey = resolveApiKey(credentials)
  const supportedFeatures: Set<TtsFeature> = new Set(["persona", "multiSpeaker"])

  return {
    name: "dia",
    supportedFeatures,
    async synthesize(request: SynthesisRequest): Promise<SynthesisResult> {
      const headers: Record<string, string> = { "Content-Type": "application/json" }
      if (apiKey) {
        headers.Authorization = `Bearer ${apiKey}`
      }

      const response = await fetch(`${baseUrl.replace(/\/$/, "")}/v1/tts`, {
        method: "POST",
        headers,
        body: JSON.stringify(buildBody(request)),
      })

      if (!response.ok) {
        const payload = await response.text()
        throw new Error(`Dia request failed (${response.status}): ${payload}`)
      }

      const buffer = await response.arrayBuffer()
      return {
        provider: "dia",
        audioBuffer: buffer,
        contentType: response.headers.get("content-type") ?? "audio/wav",
      }
    },
  }
}

export type DiaEngine = ReturnType<typeof diaEngine>

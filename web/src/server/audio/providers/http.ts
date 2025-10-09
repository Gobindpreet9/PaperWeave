import { SynthesisRequest, SynthesisResult, TtsEngine, TtsFeature } from "../types"

export function httpEngineFactory(baseUrl: string, credentials: Record<string, string>): TtsEngine {
  const normalizedBase = baseUrl.replace(/\/$/, "")
  const supportedFeatures: Set<TtsFeature> = new Set(["persona", "multiSpeaker", "customVoice"])

  function buildHeaders(): Record<string, string> {
    const headers: Record<string, string> = { "Content-Type": "application/json" }
    if (credentials.AUTH_HEADER_VALUE) {
      headers.Authorization = credentials.AUTH_HEADER_VALUE
    }
    if (credentials.AUTH_BEARER_TOKEN) {
      headers.Authorization = `Bearer ${credentials.AUTH_BEARER_TOKEN}`
    }
    return headers
  }

  return {
    name: `http:${normalizedBase}`,
    supportedFeatures,
    async synthesize(request: SynthesisRequest): Promise<SynthesisResult> {
      const targetBase = request.metadata?.customPath && typeof request.metadata.customPath === "string"
        ? `${normalizedBase}/${(request.metadata.customPath as string).replace(/^\//, "")}`
        : normalizedBase

      const payload = {
        text: request.text,
        voiceId: request.voiceId,
        personaPrompt: request.personaPrompt,
        speed: request.speed,
        metadata: request.metadata,
      }

      const response = await fetch(`${targetBase}/v1/tts`, {
        method: "POST",
        headers: buildHeaders(),
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const body = await response.text()
        throw new Error(`HTTP TTS provider failed (${response.status}): ${body}`)
      }

      const buffer = await response.arrayBuffer()
      return {
        provider: normalizedBase,
        audioBuffer: buffer,
        contentType: response.headers.get("content-type") ?? "audio/mpeg",
      }
    },
  }
}

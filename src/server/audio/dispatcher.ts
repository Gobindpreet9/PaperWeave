import { ProviderContext, SynthesisRequest, SynthesisResult, TtsEngine } from "./types"
import { elevenLabsEngine } from "./providers/elevenlabs"
import { diaEngine } from "./providers/dia"
import { httpEngineFactory } from "./providers/http"

function selectEngine(context: ProviderContext): TtsEngine {
  if (context.providerOverride) {
    if (context.providerOverride === "elevenlabs") {
      return elevenLabsEngine(context.credentials)
    }
    if (context.providerOverride === "dia") {
      return diaEngine(context.credentials)
    }
    return httpEngineFactory(context.providerOverride, context.credentials)
  }

  switch (context.tier) {
    case "pro":
      return elevenLabsEngine(context.credentials)
    case "custom":
      if (!context.userConfig?.baseUrl) {
        throw new Error("Custom tier requires a configured base URL")
      }
      return httpEngineFactory(context.userConfig.baseUrl as string, context.credentials)
    case "standard":
    default:
      return diaEngine(context.credentials)
  }
}

export async function generateAudio(request: SynthesisRequest, context: ProviderContext): Promise<SynthesisResult> {
  const engine = selectEngine(context)
  const result = await engine.synthesize(request)
  return {
    ...result,
    provider: engine.name,
  }
}

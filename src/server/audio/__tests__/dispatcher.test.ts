import { describe, expect, it, vi, beforeEach } from "vitest"

import { generateAudio } from "../dispatcher"
import * as elevenLabs from "../providers/elevenlabs"
import * as dia from "../providers/dia"
import * as http from "../providers/http"

describe("generateAudio", () => {
  const baseRequest = {
    userId: "user-1",
    sourceId: "doc-1",
    text: "Hello world",
    format: "full" as const,
  }

  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it("uses Dia engine for standard tier", async () => {
    const synthesize = vi.fn().mockResolvedValue({ provider: "dia", audioBuffer: new ArrayBuffer(8) })
    const spy = vi.spyOn(dia, "diaEngine").mockReturnValue({
      name: "dia",
      supportedFeatures: new Set(),
      synthesize,
    })

    const result = await generateAudio(baseRequest, {
      tier: "standard",
      credentials: { DIA_API_BASE_URL: "https://dia.local" },
    })

    expect(spy).toHaveBeenCalled()
    expect(result.provider).toBe("dia")
    expect(synthesize).toHaveBeenCalledWith(expect.objectContaining({ text: baseRequest.text }))
  })

  it("uses ElevenLabs for pro tier", async () => {
    const synthesize = vi.fn().mockResolvedValue({ provider: "elevenlabs", audioBuffer: new ArrayBuffer(8) })
    const spy = vi.spyOn(elevenLabs, "elevenLabsEngine").mockReturnValue({
      name: "elevenlabs",
      supportedFeatures: new Set(),
      synthesize,
    })

    const result = await generateAudio({ ...baseRequest, voiceId: "voice-123" }, {
      tier: "pro",
      credentials: { ELEVENLABS_API_KEY: "key" },
    })

    expect(spy).toHaveBeenCalled()
    expect(result.provider).toBe("elevenlabs")
  })

  it("uses HTTP adapter for custom tier", async () => {
    const synthesize = vi.fn().mockResolvedValue({ provider: "http://custom", audioBuffer: new ArrayBuffer(8) })
    const spy = vi.spyOn(http, "httpEngineFactory").mockReturnValue({
      name: "http://custom",
      supportedFeatures: new Set(),
      synthesize,
    })

    const result = await generateAudio(baseRequest, {
      tier: "custom",
      credentials: { AUTH_BEARER_TOKEN: "token" },
      userConfig: { baseUrl: "http://custom" },
    })

    expect(spy).toHaveBeenCalledWith("http://custom", expect.any(Object))
    expect(result.provider).toBe("http://custom")
  })

  it("honors provider override", async () => {
    const synthesize = vi.fn().mockResolvedValue({ provider: "elevenlabs", audioBuffer: new ArrayBuffer(8) })
    const spy = vi.spyOn(elevenLabs, "elevenLabsEngine").mockReturnValue({
      name: "elevenlabs",
      supportedFeatures: new Set(),
      synthesize,
    })

    await generateAudio({ ...baseRequest, voiceId: "voice" }, {
      tier: "standard",
      providerOverride: "elevenlabs",
      credentials: { ELEVENLABS_API_KEY: "key" },
    })

    expect(spy).toHaveBeenCalled()
    expect(synthesize).toHaveBeenCalled()
  })
})

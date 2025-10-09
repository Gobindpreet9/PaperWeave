import { afterEach, describe, expect, it, vi } from "vitest"

import { elevenLabsEngine } from "../providers/elevenlabs"
import type { SynthesisRequest } from "../types"

describe("elevenLabsEngine", () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("sends request to ElevenLabs API and returns audio buffer", async () => {
    const responseBody = new Uint8Array([1, 2, 3])
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(responseBody, {
        status: 200,
        headers: {
          "content-type": "audio/mpeg",
          "x-request-id": "req-1",
        },
      })
    )

    vi.stubGlobal("fetch", fetchMock)

    const engine = elevenLabsEngine({ ELEVENLABS_API_KEY: "dummy" })
    const request: SynthesisRequest = {
      userId: "user",
      sourceId: "doc",
      text: "Hello",
      format: "full",
      voiceId: "voice-123",
    }

    const result = await engine.synthesize(request)

    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.elevenlabs.io/v1/text-to-speech/voice-123",
      expect.objectContaining({
        method: "POST",
      })
    )
    expect(result.provider).toBe("elevenlabs")
    expect(result.contentType).toBe("audio/mpeg")
    expect(result.audioBuffer).toBeInstanceOf(ArrayBuffer)
  })

  it("throws when voiceId is missing", async () => {
    const engine = elevenLabsEngine({ ELEVENLABS_API_KEY: "dummy" })
    const request: SynthesisRequest = {
      userId: "user",
      sourceId: "doc",
      text: "Hello",
      format: "full",
    }

    await expect(engine.synthesize(request)).rejects.toThrow(/voiceId/)
  })
})

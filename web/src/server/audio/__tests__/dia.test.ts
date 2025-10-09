import { afterEach, describe, expect, it, vi } from "vitest"

import { diaEngine } from "../providers/dia"
import type { SynthesisRequest } from "../types"

describe("diaEngine", () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("calls Dia endpoint and returns buffer", async () => {
    const responseBody = new Uint8Array([4, 5, 6])
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(responseBody, {
        status: 200,
        headers: { "content-type": "audio/wav" },
      })
    )
    vi.stubGlobal("fetch", fetchMock)

    const engine = diaEngine({ DIA_API_BASE_URL: "https://dia.local" })
    const request: SynthesisRequest = {
      userId: "user",
      sourceId: "doc",
      text: "Sample",
      format: "full",
    }

    const result = await engine.synthesize(request)

    expect(fetchMock).toHaveBeenCalledWith(
      "https://dia.local/v1/tts",
      expect.objectContaining({ method: "POST" })
    )
    expect(result.audioBuffer).toBeInstanceOf(ArrayBuffer)
    expect(result.contentType).toBe("audio/wav")
  })

  it("throws when base URL missing", () => {
    expect(() => diaEngine({})).toThrow(/DIA_API_BASE_URL/)
  })
})

export type AudioFormat = "full" | "summary" | "podcast"

export interface GenerationRecord {
  id: string
  title: string
  description?: string
  format: AudioFormat
  provider: string
  voiceName?: string
  durationSeconds?: number
  createdAt: string
  audioDataUrl: string
  metadata?: Record<string, unknown>
}

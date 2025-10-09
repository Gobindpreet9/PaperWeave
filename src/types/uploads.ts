export type UploadSourceType = "file" | "url"

export interface UploadedSource {
  id: string
  filename: string
  title: string
  description?: string
  mimeType?: string
  sizeBytes: number
  wordCount?: number
  estimatedDurationMinutes?: number
  status: "ready" | "processing" | "error"
  content: string
  sourceType: UploadSourceType
  createdAt: string
  metadata?: Record<string, unknown>
}

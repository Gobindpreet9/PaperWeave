import { randomUUID } from "node:crypto"

import type { UploadedSource } from "@/types/uploads"

const uploads: UploadedSource[] = []
const MAX_UPLOADS = 50

export function recordUpload(entry: Omit<UploadedSource, "id" | "createdAt"> & { id?: string; createdAt?: string }) {
  const upload: UploadedSource = {
    id: entry.id ?? randomUUID(),
    createdAt: entry.createdAt ?? new Date().toISOString(),
    ...entry,
  }

  uploads.unshift(upload)
  if (uploads.length > MAX_UPLOADS) {
    uploads.pop()
  }

  return upload
}

export function listUploads() {
  return uploads
}

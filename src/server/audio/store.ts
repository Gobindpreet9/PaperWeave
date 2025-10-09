import { randomUUID } from "node:crypto"

import type { GenerationRecord } from "./types"

const records: GenerationRecord[] = []
const MAX_RECORDS = 50

export function recordGeneration(entry: Omit<GenerationRecord, "id" | "createdAt"> & { createdAt?: string; id?: string }) {
  const record: GenerationRecord = {
    id: entry.id ?? randomUUID(),
    createdAt: entry.createdAt ?? new Date().toISOString(),
    ...entry,
  }

  records.unshift(record)
  if (records.length > MAX_RECORDS) {
    records.pop()
  }
  return record
}

export function listGenerations() {
  return records
}

import { apiFetch } from '../client'
import { CollectionEntrySchema, type CollectionEntry } from '../schemas/collection'
import { z } from 'zod'

export async function fetchCollection(): Promise<CollectionEntry[]> {
  const data = await apiFetch<unknown>('/collection')
  return z.array(CollectionEntrySchema).parse(data)
}

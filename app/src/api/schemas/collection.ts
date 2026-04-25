import { z } from 'zod'

export const CollectionEntrySchema = z.object({
  id: z.number().int(),
  name: z.string(),
  image_url: z.string(),
  description: z.string(),
  rarity: z.string(),
  min_depth: z.number().int(),
  max_depth: z.number().int(),
  spawn_weight: z.number().int(),
  collected: z.boolean(),
  count: z.number().int(),
  last_collected_at: z.string().nullable(),
})

export type CollectionEntry = z.infer<typeof CollectionEntrySchema>

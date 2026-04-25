import { z } from 'zod'

export const SeaCreatureSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  image_url: z.string(),
  description: z.string(),
  rarity: z.string(),
  min_depth: z.number().int(),
  max_depth: z.number().int(),
  spawn_weight: z.number().int(),
})

export type SeaCreature = z.infer<typeof SeaCreatureSchema>

import { z } from 'zod'

export const AchievementSchema = z.object({
  id: z.number().int(),
  key: z.string(),
  name: z.string(),
  description: z.string(),
  icon_url: z.string(),
  condition_type: z.string(),
  condition_value: z.number().int(),
  achieved: z.boolean(),
  achieved_at: z.string().nullable(),
})

export type Achievement = z.infer<typeof AchievementSchema>

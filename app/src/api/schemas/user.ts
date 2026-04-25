import { z } from 'zod'

export const UserSchema = z.object({
  id: z.number().int(),
  username: z.string(),
  current_depth: z.number().int(),
  current_streak: z.number().int(),
  longest_streak: z.number().int(),
  total_diary_count: z.number().int(),
  last_diary_date: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
})

export type User = z.infer<typeof UserSchema>

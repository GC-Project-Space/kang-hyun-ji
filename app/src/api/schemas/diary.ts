import { z } from 'zod'

export const DiaryCategory = z.enum(['감사', '일상', '감정', '목표', '기타'])
export type DiaryCategoryType = z.infer<typeof DiaryCategory>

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

export const DiarySchema = z.object({
  id: z.number().int(),
  user_id: z.number().int(),
  title: z.string(),
  content: z.string(),
  category: DiaryCategory,
  depth: z.number().int(),
  diary_date: z.string(),
  creature: SeaCreatureSchema.nullable(),
  creature_id: z.number().int().nullable(),
  hatched_at: z.string().nullable(),
  hatches_at: z.string().nullable(),
  is_hatched: z.boolean(),
  created_at: z.string(),
  updated_at: z.string(),
})

export type Diary = z.infer<typeof DiarySchema>
export type SeaCreature = z.infer<typeof SeaCreatureSchema>

export interface CreateDiaryInput {
  title: string
  content: string
  category: DiaryCategoryType
  diary_date: string
}

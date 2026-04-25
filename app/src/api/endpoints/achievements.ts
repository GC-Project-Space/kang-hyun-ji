import { apiFetch } from '../client'
import { AchievementSchema, type Achievement } from '../schemas/achievement'
import { z } from 'zod'

export async function fetchAchievements(): Promise<Achievement[]> {
  const data = await apiFetch<unknown>('/achievements')
  return z.array(AchievementSchema).parse(data)
}

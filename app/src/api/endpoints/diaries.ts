import { apiFetch } from '../client'
import { DiarySchema, type Diary, type CreateDiaryInput } from '../schemas/diary'
import { z } from 'zod'

export async function fetchDiaries(): Promise<Diary[]> {
  const data = await apiFetch<unknown>('/diaries')
  return z.array(DiarySchema).parse(data)
}

export async function fetchDiary(id: number): Promise<Diary> {
  const data = await apiFetch<unknown>(`/diaries/${id}`)
  return DiarySchema.parse(data)
}

export async function createDiary(input: CreateDiaryInput): Promise<Diary> {
  const data = await apiFetch<unknown>('/diaries', {
    method: 'POST',
    body: JSON.stringify(input),
  })
  return DiarySchema.parse(data)
}

export async function hatchDiary(id: number): Promise<unknown> {
  return apiFetch<unknown>(`/diaries/${id}/hatch`, { method: 'POST' })
}

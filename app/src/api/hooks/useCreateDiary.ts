import { useMutation, useQueryClient } from '@tanstack/react-query'
import { keys } from '../queryKeys'
import { createDiary } from '../endpoints/diaries'
import type { Diary, CreateDiaryInput } from '../schemas/diary'

export function useCreateDiary() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateDiaryInput) => createDiary(input),
    onMutate: async (input) => {
      await qc.cancelQueries({ queryKey: keys.diaries.list() })
      const prev = qc.getQueryData<Diary[]>(keys.diaries.list())

      const optimistic: Diary = {
        id: -Date.now(),
        user_id: 1,
        title: input.title,
        content: input.content,
        category: input.category,
        depth: 0,
        diary_date: input.diary_date,
        creature: null,
        creature_id: null,
        hatched_at: null,
        hatches_at: null,
        is_hatched: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      qc.setQueryData<Diary[]>(keys.diaries.list(), (old) => [optimistic, ...(old ?? [])])
      return { prev }
    },
    onError: (_err, _input, ctx) => {
      if (ctx?.prev) qc.setQueryData(keys.diaries.list(), ctx.prev)
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: keys.diaries.list() })
      qc.invalidateQueries({ queryKey: keys.me.detail() })
      qc.invalidateQueries({ queryKey: keys.achievements.all() })
    },
  })
}

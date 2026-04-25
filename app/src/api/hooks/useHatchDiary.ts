import { useMutation, useQueryClient } from '@tanstack/react-query'
import { keys } from '../queryKeys'
import { hatchDiary } from '../endpoints/diaries'

export function useHatchDiary() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (diaryId: number) => hatchDiary(diaryId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: keys.diaries.list() })
      qc.invalidateQueries({ queryKey: keys.collection.all() })
      qc.invalidateQueries({ queryKey: keys.achievements.all() })
      qc.invalidateQueries({ queryKey: keys.me.detail() })
    },
  })
}

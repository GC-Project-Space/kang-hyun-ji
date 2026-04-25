import { useQuery } from '@tanstack/react-query'
import { keys } from '../queryKeys'
import { fetchDiaries } from '../endpoints/diaries'

export function useDiaries() {
  return useQuery({
    queryKey: keys.diaries.list(),
    queryFn: fetchDiaries,
  })
}

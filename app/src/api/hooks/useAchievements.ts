import { useQuery } from '@tanstack/react-query'
import { keys } from '../queryKeys'
import { fetchAchievements } from '../endpoints/achievements'

export function useAchievements() {
  return useQuery({
    queryKey: keys.achievements.list(),
    queryFn: fetchAchievements,
  })
}

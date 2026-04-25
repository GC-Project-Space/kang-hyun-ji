import { useQuery } from '@tanstack/react-query'
import { keys } from '../queryKeys'
import { fetchCreatures } from '../endpoints/creatures'

export function useCreatures() {
  return useQuery({
    queryKey: keys.creatures.list(),
    queryFn: fetchCreatures,
  })
}

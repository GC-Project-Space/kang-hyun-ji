import { useQuery } from '@tanstack/react-query'
import { keys } from '../queryKeys'
import { fetchCollection } from '../endpoints/collection'

export function useCollection() {
  return useQuery({
    queryKey: keys.collection.list(),
    queryFn: fetchCollection,
  })
}

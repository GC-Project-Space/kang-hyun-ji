import { useQuery } from '@tanstack/react-query'
import { keys } from '../queryKeys'
import { fetchMe } from '../endpoints/users'

export function useMe() {
  return useQuery({
    queryKey: keys.me.detail(),
    queryFn: fetchMe,
  })
}

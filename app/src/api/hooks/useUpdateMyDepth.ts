import { useMemo } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { keys } from '../queryKeys'
import { patchMyDepth } from '../endpoints/users'
import type { User } from '../schemas/user'
import { debounce } from '@/lib/debounce'

export function useUpdateMyDepth() {
  const qc = useQueryClient()

  const mutation = useMutation({
    mutationFn: patchMyDepth,
    onSuccess: (updated) => {
      qc.setQueryData<User>(keys.me.detail(), updated)
    },
  })

  const setDepth = useMemo(
    () => debounce((d: number) => mutation.mutate(d), 500),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  return { setDepth }
}

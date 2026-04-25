import { apiFetch } from '../client'
import { UserSchema, type User } from '../schemas/user'

export async function fetchMe(): Promise<User> {
  const data = await apiFetch<unknown>('/users/me')
  return UserSchema.parse(data)
}

export async function patchMyDepth(depth: number): Promise<User> {
  const data = await apiFetch<unknown>('/users/me/depth', {
    method: 'PATCH',
    body: JSON.stringify({ depth }),
  })
  return UserSchema.parse(data)
}

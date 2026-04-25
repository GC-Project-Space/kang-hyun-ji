import { apiFetch } from '../client'
import { SeaCreatureSchema, type SeaCreature } from '../schemas/creature'
import { z } from 'zod'

export async function fetchCreatures(): Promise<SeaCreature[]> {
  const data = await apiFetch<unknown>('/creatures')
  return z.array(SeaCreatureSchema).parse(data)
}

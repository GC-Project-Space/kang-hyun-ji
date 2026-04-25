import type { WorldObject } from '../types'
import type { SeaCreature } from '../api/schemas/creature'
import type { Diary } from '../api/schemas/diary'

function glowFromRarity(rarity: string): string {
  switch (rarity) {
    case 'legendary': return 'rgba(255,200,100,0.6)'
    case 'rare': return 'rgba(180,140,255,0.5)'
    case 'uncommon': return 'rgba(120,220,180,0.5)'
    default: return 'rgba(120,200,255,0.45)'
  }
}

function deterministicX(seed: number, slot: number): number {
  const raw = ((seed * 2654435761) ^ (slot * 1234567891)) >>> 0
  return 10 + (raw % 80)
}

export function buildWorldObjects(
  catalog: SeaCreature[],
  diaries: Diary[],
): WorldObject[] {
  const collectedIds = new Set(
    diaries
      .filter((d) => d.is_hatched && d.creature_id !== null)
      .map((d) => d.creature_id!),
  )

  const creatureMap = new Map(catalog.map((c) => [c.id, c]))

  const fishObjects: WorldObject[] = []
  let slot = 0
  for (const id of collectedIds) {
    const c = creatureMap.get(id)
    if (!c) continue
    fishObjects.push({
      kind: 'fish',
      x: deterministicX(id, slot++),
      depth: Math.round((c.min_depth + c.max_depth) / 2),
      src: c.image_url,
      glow: glowFromRarity(c.rarity),
      label: c.name,
    })
  }

  const eggObjects: WorldObject[] = diaries
    .filter((d) => !d.is_hatched && d.hatches_at !== null)
    .map((d, i) => ({
      kind: 'egg' as const,
      x: deterministicX(d.id, i + 100),
      depth: d.depth,
      label: String(d.id),
      diaryId: d.id,
      hatchesAt: d.hatches_at ?? undefined,
    }))

  return [...fishObjects, ...eggObjects]
}

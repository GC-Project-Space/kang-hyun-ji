import type { CollectionEntry } from '../schemas/collection'
import type { SeaCreature } from '../schemas/creature'
import type { Creature } from '@/types'
import { zoneForDepth } from '@/lib/depth'

function glowFromRarity(rarity: string): string {
  switch (rarity) {
    case 'legendary': return 'rgba(255,200,100,0.6)'
    case 'rare': return 'rgba(180,140,255,0.5)'
    case 'uncommon': return 'rgba(120,220,180,0.5)'
    default: return 'rgba(120,200,255,0.45)'
  }
}

export function collectionEntryToCreature(e: CollectionEntry): Creature & { count: number; lastCollectedAt: string | null } {
  const midDepth = Math.round((e.min_depth + e.max_depth) / 2)
  const zone = zoneForDepth(midDepth)
  return {
    id: String(e.id),
    name: e.name,
    latin: '',
    depth: midDepth,
    zone: zone.name,
    discovered: e.collected,
    src: e.image_url,
    glow: glowFromRarity(e.rarity),
    rare: e.rarity === 'legendary' || e.rarity === 'rare',
    count: e.count,
    lastCollectedAt: e.last_collected_at,
  }
}

export function seaCreatureToCreature(c: SeaCreature, discovered = false): Creature {
  const midDepth = Math.round((c.min_depth + c.max_depth) / 2)
  const zone = zoneForDepth(midDepth)
  return {
    id: String(c.id),
    name: c.name,
    latin: '',
    depth: midDepth,
    zone: zone.name,
    discovered,
    src: c.image_url,
    glow: glowFromRarity(c.rarity),
    rare: c.rarity === 'legendary' || c.rarity === 'rare',
  }
}

import { differenceInCalendarDays, parseISO } from 'date-fns'
import type { Diary } from '../schemas/diary'
import type { RecentEntry } from '@/types'

function glowFromRarity(rarity: string): string {
  switch (rarity) {
    case 'legendary': return 'rgba(255,200,100,0.6)'
    case 'rare': return 'rgba(180,140,255,0.5)'
    case 'uncommon': return 'rgba(120,220,180,0.5)'
    default: return 'rgba(120,200,255,0.45)'
  }
}

export function diaryToRecentEntry(d: Diary): RecentEntry {
  const isHatched = d.is_hatched && d.creature !== null
  const src = isHatched && d.creature ? d.creature.image_url : '/assets/icon-egg.svg'
  const glow = isHatched && d.creature ? glowFromRarity(d.creature.rarity) : 'rgba(255,255,200,0.35)'
  const name = isHatched && d.creature ? d.creature.name : '알'
  const daysAgo = differenceInCalendarDays(new Date(), parseISO(d.diary_date))

  return {
    id: String(d.id),
    name,
    src,
    glow,
    depth: d.depth,
    daysAgo,
    diary: d.content.slice(0, 80),
    title: d.title,
    content: d.content,
    date: d.diary_date.slice(0, 10),
    mood: d.category,
  }
}
